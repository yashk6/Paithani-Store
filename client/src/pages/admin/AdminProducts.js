import React, { useEffect, useState } from 'react';
import { getProducts, createProduct, updateProduct, deleteProduct } from '../../api';
import toast from 'react-hot-toast';
import './Admin.css';

const fmt = (p) => `₹${Number(p).toLocaleString('en-IN')}`;
const CATEGORIES = ['Yeola Paithani', 'Nashik Paithani', 'Pure Silk', 'Cotton Paithani', 'Bridal', 'Festival'];
const ZARI_TYPES = ['Pure Gold Zari', 'Silver Zari', 'Antique Zari', 'Synthetic Zari'];

const EMPTY_FORM = { name: '', description: '', price: '', discountPrice: '', images: '', category: 'Yeola Paithani', color: '', borderDesign: '', palluDesign: '', zariType: 'Pure Gold Zari', fabric: 'Pure Silk', length: 6.5, weight: 800, stock: '', isFeatured: false, isNew: false, isBestseller: false, tags: '' };

const AdminProducts = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modal, setModal] = useState(null); // null | 'create' | 'edit'
  const [editProduct, setEditProduct] = useState(null);
  const [form, setForm] = useState(EMPTY_FORM);
  const [saving, setSaving] = useState(false);
  const [search, setSearch] = useState('');

  const fetchProducts = async () => {
    setLoading(true);
    try {
      const res = await getProducts({ limit: 100 });
      setProducts(res.data.products);
    } catch (err) { console.error(err); }
    finally { setLoading(false); }
  };

  useEffect(() => { fetchProducts(); }, []);

  const openCreate = () => { setForm(EMPTY_FORM); setEditProduct(null); setModal('create'); };
  const openEdit = (p) => {
    setForm({ ...p, images: p.images?.join(', ') || '', tags: p.tags?.join(', ') || '', discountPrice: p.discountPrice || '' });
    setEditProduct(p);
    setModal('edit');
  };
  const closeModal = () => { setModal(null); setEditProduct(null); };

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const payload = {
        ...form,
        price: Number(form.price),
        discountPrice: Number(form.discountPrice) || 0,
        stock: Number(form.stock),
        length: Number(form.length),
        weight: Number(form.weight),
        images: form.images ? form.images.split(',').map(s => s.trim()).filter(Boolean) : [],
        tags: form.tags ? form.tags.split(',').map(s => s.trim()).filter(Boolean) : [],
      };
      if (modal === 'edit') {
        await updateProduct(editProduct._id, payload);
        toast.success('Product updated');
      } else {
        await createProduct(payload);
        toast.success('Product created');
      }
      closeModal();
      fetchProducts();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Save failed');
    } finally { setSaving(false); }
  };

  const handleDelete = async (id, name) => {
    if (!window.confirm(`Delete "${name}"? This cannot be undone.`)) return;
    try {
      await deleteProduct(id);
      toast.success('Product deleted');
      fetchProducts();
    } catch { toast.error('Delete failed'); }
  };

  const filtered = products.filter(p => p.name.toLowerCase().includes(search.toLowerCase()) || p.category.toLowerCase().includes(search.toLowerCase()));

  return (
    <div className="admin-page page-container">
      <div className="admin-header">
        <div>
          <h1>Products</h1>
          <p>{products.length} total products</p>
        </div>
        <button className="btn-primary" onClick={openCreate}><span>+ Add Product</span></button>
      </div>

      <div className="admin-toolbar">
        <input className="admin-search" type="text" placeholder="Search products..." value={search} onChange={e => setSearch(e.target.value)} />
      </div>

      {loading ? <div className="loading-spinner"><div className="spinner" /></div> : (
        <div className="admin-table-wrap">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Image</th><th>Name</th><th>Category</th><th>Price</th><th>Stock</th><th>Rating</th><th>Flags</th><th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map(p => (
                <tr key={p._id}>
                  <td><img src={p.images?.[0]} alt={p.name} className="admin-product-thumb" onError={e => { e.target.style.display='none'; }} /></td>
                  <td className="admin-product-name">{p.name}</td>
                  <td>{p.category}</td>
                  <td>
                    {p.discountPrice > 0 ? (
                      <><span style={{ color: 'var(--rich-crimson)', fontWeight: 600 }}>{fmt(p.discountPrice)}</span><br/><span style={{ textDecoration: 'line-through', color: '#aaa', fontSize: '0.8rem' }}>{fmt(p.price)}</span></>
                    ) : fmt(p.price)}
                  </td>
                  <td><span style={{ color: p.stock === 0 ? 'var(--rich-crimson)' : p.stock <= 3 ? 'var(--gold-dark)' : 'var(--peacock-green)', fontWeight: 600 }}>{p.stock}</span></td>
                  <td>{'★'.repeat(Math.round(p.rating))} <small>({p.numReviews})</small></td>
                  <td className="admin-flags">
                    {p.isFeatured && <span className="flag-badge flag-featured">Featured</span>}
                    {p.isNew && <span className="flag-badge flag-new">New</span>}
                    {p.isBestseller && <span className="flag-badge flag-best">Bestseller</span>}
                  </td>
                  <td className="admin-actions">
                    <button className="admin-btn-edit" onClick={() => openEdit(p)}>Edit</button>
                    <button className="admin-btn-delete" onClick={() => handleDelete(p._id, p.name)}>Delete</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Modal */}
      {modal && (
        <div className="admin-modal-backdrop" onClick={closeModal}>
          <div className="admin-modal" onClick={e => e.stopPropagation()}>
            <div className="admin-modal__header">
              <h3>{modal === 'edit' ? 'Edit Product' : 'Add New Product'}</h3>
              <button onClick={closeModal} className="admin-modal__close">✕</button>
            </div>
            <form onSubmit={handleSave} className="admin-product-form">
              <div className="form-row-2">
                <div className="form-group"><label>Product Name *</label><input required value={form.name} onChange={e => setForm(f=>({...f,name:e.target.value}))} /></div>
                <div className="form-group"><label>Category *</label><select value={form.category} onChange={e => setForm(f=>({...f,category:e.target.value}))}>{CATEGORIES.map(c=><option key={c}>{c}</option>)}</select></div>
              </div>
              <div className="form-group"><label>Description *</label><textarea rows="3" required value={form.description} onChange={e => setForm(f=>({...f,description:e.target.value}))} /></div>
              <div className="form-row-3">
                <div className="form-group"><label>Price (₹) *</label><input type="number" required value={form.price} onChange={e => setForm(f=>({...f,price:e.target.value}))} /></div>
                <div className="form-group"><label>Discount Price (₹)</label><input type="number" value={form.discountPrice} onChange={e => setForm(f=>({...f,discountPrice:e.target.value}))} /></div>
                <div className="form-group"><label>Stock *</label><input type="number" required value={form.stock} onChange={e => setForm(f=>({...f,stock:e.target.value}))} /></div>
              </div>
              <div className="form-row-2">
                <div className="form-group"><label>Color *</label><input required value={form.color} onChange={e => setForm(f=>({...f,color:e.target.value}))} /></div>
                <div className="form-group"><label>Zari Type</label><select value={form.zariType} onChange={e => setForm(f=>({...f,zariType:e.target.value}))}>{ZARI_TYPES.map(z=><option key={z}>{z}</option>)}</select></div>
              </div>
              <div className="form-row-2">
                <div className="form-group"><label>Border Design</label><input value={form.borderDesign} onChange={e => setForm(f=>({...f,borderDesign:e.target.value}))} /></div>
                <div className="form-group"><label>Pallu Design</label><input value={form.palluDesign} onChange={e => setForm(f=>({...f,palluDesign:e.target.value}))} /></div>
              </div>
              <div className="form-group"><label>Image URLs (comma-separated)</label><input value={form.images} onChange={e => setForm(f=>({...f,images:e.target.value}))} placeholder="https://..., https://..." /></div>
              <div className="form-group"><label>Tags (comma-separated)</label><input value={form.tags} onChange={e => setForm(f=>({...f,tags:e.target.value}))} placeholder="wedding, bridal, premium" /></div>
              <div className="form-row-3">
                <div className="form-group"><label>Fabric</label><input value={form.fabric} onChange={e => setForm(f=>({...f,fabric:e.target.value}))} /></div>
                <div className="form-group"><label>Length (m)</label><input type="number" step="0.1" value={form.length} onChange={e => setForm(f=>({...f,length:e.target.value}))} /></div>
                <div className="form-group"><label>Weight (g)</label><input type="number" value={form.weight} onChange={e => setForm(f=>({...f,weight:e.target.value}))} /></div>
              </div>
              <div className="admin-checkboxes">
                {[['isFeatured','Featured'],['isNew','New Arrival'],['isBestseller','Bestseller']].map(([key,label])=>(
                  <label key={key} className="admin-checkbox">
                    <input type="checkbox" checked={!!form[key]} onChange={e => setForm(f=>({...f,[key]:e.target.checked}))} />
                    {label}
                  </label>
                ))}
              </div>
              <div className="admin-modal__actions">
                <button type="button" className="btn-secondary" onClick={closeModal}>Cancel</button>
                <button type="submit" className="btn-primary" disabled={saving}><span>{saving ? 'Saving...' : modal === 'edit' ? 'Update Product' : 'Create Product'}</span></button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminProducts;
