import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getProduct, addReview, getProducts } from '../api';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import ProductCard from '../components/ProductCard';
import toast from 'react-hot-toast';
import './ProductDetailPage.css';

const renderStars = (r) => '★'.repeat(Math.floor(r)) + (r % 1 >= 0.5 ? '½' : '') + '☆'.repeat(5 - Math.floor(r) - (r % 1 >= 0.5 ? 1 : 0));
const fmt = (p) => `₹${p.toLocaleString('en-IN')}`;

const ProductDetailPage = () => {
  const { id } = useParams();
  const { addItem } = useCart();
  const { user } = useAuth();
  const [product, setProduct] = useState(null);
  const [related, setRelated] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeImg, setActiveImg] = useState(0);
  const [qty, setQty] = useState(1);
  const [activeTab, setActiveTab] = useState('details');
  const [reviewForm, setReviewForm] = useState({ rating: 5, comment: '' });
  const [submittingReview, setSubmittingReview] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
    setLoading(true);
    getProduct(id)
      .then(res => {
        setProduct(res.data);
        setActiveImg(0);
        return getProducts({ category: res.data.category, limit: 4 });
      })
      .then(res => setRelated(res.data.products.filter(p => p._id !== id).slice(0, 4)))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [id]);

  const handleAddToCart = () => addItem(product._id, qty);

  const handleBuyNow = () => { addItem(product._id, qty); };

  const handleReviewSubmit = async (e) => {
    e.preventDefault();
    if (!user) { toast.error('Please login to leave a review'); return; }
    setSubmittingReview(true);
    try {
      await addReview(id, reviewForm);
      toast.success('Review submitted!');
      const res = await getProduct(id);
      setProduct(res.data);
      setReviewForm({ rating: 5, comment: '' });
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to submit review');
    } finally {
      setSubmittingReview(false);
    }
  };

  if (loading) return <div className="loading-spinner" style={{ minHeight: '60vh' }}><div className="spinner" /></div>;
  if (!product) return <div className="page-container"><h2>Product not found</h2></div>;

  const price = product.discountPrice > 0 ? product.discountPrice : product.price;
  const discount = product.discountPrice > 0 ? Math.round(((product.price - product.discountPrice) / product.price) * 100) : 0;

  return (
    <div className="product-detail-page">
      <div className="page-container">
        {/* Breadcrumb */}
        <nav className="breadcrumb">
          <Link to="/">Home</Link> <span>/</span>
          <Link to="/products">Collections</Link> <span>/</span>
          <Link to={`/products?category=${product.category}`}>{product.category}</Link> <span>/</span>
          <span>{product.name}</span>
        </nav>

        <div className="product-detail">
          {/* Images */}
          <div className="product-detail__images">
            <div className="product-detail__main-img">
              <img src={product.images?.[activeImg] || 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=800'} alt={product.name} />
              {discount > 0 && <span className="badge badge-sale product-detail__discount-badge">{discount}% Off</span>}
            </div>
            {product.images?.length > 1 && (
              <div className="product-detail__thumbnails">
                {product.images.map((img, i) => (
                  <button key={i} className={`product-detail__thumb ${activeImg === i ? 'product-detail__thumb--active' : ''}`} onClick={() => setActiveImg(i)}>
                    <img src={img} alt={`View ${i+1}`} />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Info */}
          <div className="product-detail__info">
            <div className="product-detail__category">{product.category}</div>
            <h1 className="product-detail__name">{product.name}</h1>

            <div className="product-detail__rating">
              <span className="stars">{renderStars(product.rating)}</span>
              <span>{product.rating.toFixed(1)} ({product.numReviews} reviews)</span>
            </div>

            <div className="product-detail__price">
              {product.discountPrice > 0 ? (
                <>
                  <span className="price-discount" style={{ fontSize: '2rem' }}>{fmt(product.discountPrice)}</span>
                  <span className="price-original" style={{ fontSize: '1.2rem' }}>{fmt(product.price)}</span>
                  <span className="badge badge-sale">{discount}% off</span>
                </>
              ) : (
                <span className="price-regular" style={{ fontSize: '2rem' }}>{fmt(product.price)}</span>
              )}
            </div>

            <div className="product-detail__divider" />

            <div className="product-detail__specs">
              {[
                ['Color', product.color],
                ['Zari Type', product.zariType],
                ['Fabric', product.fabric],
                ['Length', `${product.length} meters`],
                ['Weight', `${product.weight} grams`],
                ['Border Design', product.borderDesign],
                ['Pallu Design', product.palluDesign],
              ].filter(([,v]) => v).map(([label, val]) => (
                <div key={label} className="product-detail__spec">
                  <span className="product-detail__spec-label">{label}</span>
                  <span className="product-detail__spec-value">{val}</span>
                </div>
              ))}
            </div>

            <div className="product-detail__divider" />

            {/* Stock */}
            <div className="product-detail__stock">
              {product.stock > 0 ? (
                <span className="in-stock">✓ In Stock ({product.stock} available)</span>
              ) : (
                <span className="out-of-stock">✗ Out of Stock</span>
              )}
            </div>

            {/* Qty & Actions */}
            {product.stock > 0 && (
              <>
                <div className="product-detail__qty">
                  <label>Quantity</label>
                  <div className="qty-control">
                    <button onClick={() => setQty(q => Math.max(1, q - 1))}>−</button>
                    <span>{qty}</span>
                    <button onClick={() => setQty(q => Math.min(product.stock, q + 1))}>+</button>
                  </div>
                </div>
                <div className="product-detail__actions">
                  <button className="btn-secondary" style={{ flex: 1 }} onClick={handleAddToCart}>Add to Cart</button>
                  <Link to="/cart" className="btn-primary" style={{ flex: 1, textAlign: 'center', display: 'flex', alignItems: 'center', justifyContent: 'center' }} onClick={handleBuyNow}><span>Buy Now</span></Link>
                </div>
              </>
            )}

            {/* Guarantees */}
            <div className="product-detail__guarantees">
              <div className="guarantee-item"><span>🪡</span><span>100% Handwoven</span></div>
              <div className="guarantee-item"><span>✨</span><span>Authenticity Certified</span></div>
              <div className="guarantee-item"><span>📦</span><span>Free Shipping</span></div>
              <div className="guarantee-item"><span>🔄</span><span>7-Day Returns</span></div>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="product-detail__tabs">
          <div className="tabs-header">
            {['details', 'care', 'reviews'].map(tab => (
              <button key={tab} className={`tab-btn ${activeTab === tab ? 'tab-btn--active' : ''}`} onClick={() => setActiveTab(tab)}>
                {tab === 'details' ? 'Product Details' : tab === 'care' ? 'Care Instructions' : `Reviews (${product.numReviews})`}
              </button>
            ))}
          </div>

          <div className="tab-content">
            {activeTab === 'details' && (
              <div>
                <p style={{ marginBottom: '1rem', fontStyle: 'italic', fontSize: '1.05rem', lineHeight: 1.9 }}>{product.description}</p>
                {product.tags?.length > 0 && (
                  <div className="product-tags">
                    {product.tags.map(tag => <span key={tag} className="product-tag">{tag}</span>)}
                  </div>
                )}
              </div>
            )}
            {activeTab === 'care' && (
              <ul className="care-list">
                <li>🫧 Dry clean only to preserve the zari and silk</li>
                <li>🌬️ Air dry in shade — never wring or tumble dry</li>
                <li>🧴 Avoid contact with perfumes and deodorants directly</li>
                <li>📦 Store wrapped in muslin cloth, away from moisture</li>
                <li>♨️ Iron on the reverse side with low heat setting</li>
                <li>💎 Gold zari may tarnish if exposed to humidity — store in silica gel packets</li>
              </ul>
            )}
            {activeTab === 'reviews' && (
              <div className="reviews-section">
                {product.reviews?.length === 0 ? (
                  <p style={{ fontStyle: 'italic', color: 'var(--silk-brown)' }}>No reviews yet. Be the first to share your experience!</p>
                ) : (
                  <div className="reviews-list">
                    {product.reviews.map((r, i) => (
                      <div key={i} className="review-item">
                        <div className="review-header">
                          <div className="review-avatar">{r.name[0]}</div>
                          <div>
                            <strong>{r.name}</strong>
                            <div className="stars" style={{ fontSize: '0.9rem' }}>{'★'.repeat(r.rating)}{'☆'.repeat(5-r.rating)}</div>
                          </div>
                          <span className="review-date">{new Date(r.createdAt).toLocaleDateString('en-IN', { year: 'numeric', month: 'long' })}</span>
                        </div>
                        <p>{r.comment}</p>
                      </div>
                    ))}
                  </div>
                )}
                {user && (
                  <form className="review-form" onSubmit={handleReviewSubmit}>
                    <h4>Write a Review</h4>
                    <div className="form-group">
                      <label>Rating</label>
                      <select value={reviewForm.rating} onChange={e => setReviewForm(f => ({ ...f, rating: Number(e.target.value) }))}>
                        {[5,4,3,2,1].map(r => <option key={r} value={r}>{r} Star{r > 1 ? 's' : ''}</option>)}
                      </select>
                    </div>
                    <div className="form-group">
                      <label>Your Review</label>
                      <textarea rows="4" required value={reviewForm.comment} onChange={e => setReviewForm(f => ({ ...f, comment: e.target.value }))} placeholder="Share your experience with this saree..." />
                    </div>
                    <button type="submit" className="btn-primary" disabled={submittingReview}><span>{submittingReview ? 'Submitting...' : 'Submit Review'}</span></button>
                  </form>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Related */}
        {related.length > 0 && (
          <section style={{ marginTop: '4rem' }}>
            <div className="section-header">
              <h2>You May Also Like</h2>
              <div className="divider"><span className="divider-icon">✦</span></div>
            </div>
            <div className="products-grid">
              {related.map(p => <ProductCard key={p._id} product={p} />)}
            </div>
          </section>
        )}
      </div>
    </div>
  );
};

export default ProductDetailPage;
