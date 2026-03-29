import React, { useState, useEffect, useCallback } from 'react';
import { useSearchParams } from 'react-router-dom';
import { getProducts } from '../api';
import ProductCard from '../components/ProductCard';
import './ProductsPage.css';

const CATEGORIES = ['Yeola Paithani', 'Nashik Paithani', 'Pure Silk', 'Cotton Paithani', 'Bridal', 'Festival'];
const ZARI_TYPES = ['Pure Gold Zari', 'Silver Zari', 'Antique Zari', 'Synthetic Zari'];
const SORT_OPTIONS = [
  { value: 'newest', label: 'Newest First' },
  { value: 'price-asc', label: 'Price: Low to High' },
  { value: 'price-desc', label: 'Price: High to Low' },
  { value: 'rating', label: 'Top Rated' },
];

const ProductsPage = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [products, setProducts] = useState([]);
  const [total, setTotal] = useState(0);
  const [pages, setPages] = useState(1);
  const [loading, setLoading] = useState(true);
  const [filtersOpen, setFiltersOpen] = useState(false);

  const page = Number(searchParams.get('page') || 1);
  const category = searchParams.get('category') || '';
  const sort = searchParams.get('sort') || 'newest';
  const search = searchParams.get('search') || '';
  const minPrice = searchParams.get('minPrice') || '';
  const maxPrice = searchParams.get('maxPrice') || '';
  const zariType = searchParams.get('zariType') || '';

  const fetchProducts = useCallback(async () => {
    setLoading(true);
    try {
      const params = { page, sort, limit: 12 };
      if (category) params.category = category;
      if (search) params.search = search;
      if (minPrice) params.minPrice = minPrice;
      if (maxPrice) params.maxPrice = maxPrice;
      if (zariType) params.zariType = zariType;
      const res = await getProducts(params);
      setProducts(res.data.products);
      setTotal(res.data.total);
      setPages(res.data.pages);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, [page, category, sort, search, minPrice, maxPrice, zariType]);

  useEffect(() => { fetchProducts(); }, [fetchProducts]);

  const setParam = (key, value) => {
    const params = Object.fromEntries(searchParams);
    if (value) params[key] = value; else delete params[key];
    delete params.page;
    setSearchParams(params);
  };

  const clearFilters = () => setSearchParams({});

  return (
    <div className="products-page">
      {/* Header */}
      <div className="products-page__header">
        <div className="products-page__header-content">
          <h1>{category || 'All Collections'}</h1>
          {search && <p>Search results for "<em>{search}</em>"</p>}
          <p className="products-page__count">{total} sarees found</p>
        </div>
      </div>

      <div className="products-page__layout page-container">
        {/* Sidebar Filters */}
        <aside className={`filters-sidebar ${filtersOpen ? 'filters-sidebar--open' : ''}`}>
          <div className="filters-sidebar__header">
            <h3>Filters</h3>
            <button className="filters-sidebar__close" onClick={() => setFiltersOpen(false)}>✕</button>
          </div>

          {/* Category */}
          <div className="filter-group">
            <h4>Category</h4>
            <div className="filter-options">
              <button className={`filter-option ${!category ? 'filter-option--active' : ''}`} onClick={() => setParam('category', '')}>All</button>
              {CATEGORIES.map(c => (
                <button key={c} className={`filter-option ${category === c ? 'filter-option--active' : ''}`} onClick={() => setParam('category', c)}>{c}</button>
              ))}
            </div>
          </div>

          {/* Zari Type */}
          <div className="filter-group">
            <h4>Zari Type</h4>
            <div className="filter-options">
              {ZARI_TYPES.map(z => (
                <button key={z} className={`filter-option ${zariType === z ? 'filter-option--active' : ''}`} onClick={() => setParam('zariType', zariType === z ? '' : z)}>{z}</button>
              ))}
            </div>
          </div>

          {/* Price Range */}
          <div className="filter-group">
            <h4>Price Range</h4>
            <div className="price-inputs">
              <input type="number" placeholder="Min ₹" value={minPrice}
                onChange={e => setParam('minPrice', e.target.value)} />
              <span>to</span>
              <input type="number" placeholder="Max ₹" value={maxPrice}
                onChange={e => setParam('maxPrice', e.target.value)} />
            </div>
            <div className="price-presets">
              {[['0','5000','Under ₹5K'],['5000','20000','₹5K–20K'],['20000','50000','₹20K–50K'],['50000','','₹50K+']].map(([mn,mx,label]) => (
                <button key={label} className="filter-option" onClick={() => { setParam('minPrice', mn); setParam('maxPrice', mx); }}>{label}</button>
              ))}
            </div>
          </div>

          <button className="clear-filters-btn" onClick={clearFilters}>Clear All Filters</button>
        </aside>

        {/* Main Content */}
        <div className="products-page__main">
          {/* Toolbar */}
          <div className="products-toolbar">
            <button className="toolbar-filter-btn" onClick={() => setFiltersOpen(true)}>
              ☰ Filters
            </button>
            <div className="toolbar-sort">
              <label>Sort by:</label>
              <select value={sort} onChange={e => setParam('sort', e.target.value)}>
                {SORT_OPTIONS.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
              </select>
            </div>
          </div>

          {/* Active Filters */}
          {(category || zariType || minPrice || maxPrice || search) && (
            <div className="active-filters">
              {category && <span className="active-filter">{category} <button onClick={() => setParam('category', '')}>✕</button></span>}
              {zariType && <span className="active-filter">{zariType} <button onClick={() => setParam('zariType', '')}>✕</button></span>}
              {(minPrice || maxPrice) && <span className="active-filter">₹{minPrice||'0'} – ₹{maxPrice||'∞'} <button onClick={() => { setParam('minPrice',''); setParam('maxPrice',''); }}>✕</button></span>}
              {search && <span className="active-filter">"{search}" <button onClick={() => setParam('search','')}>✕</button></span>}
            </div>
          )}

          {/* Products */}
          {loading ? (
            <div className="loading-spinner"><div className="spinner" /></div>
          ) : products.length === 0 ? (
            <div className="no-products">
              <div className="no-products__icon">🪡</div>
              <h3>No Sarees Found</h3>
              <p>Try adjusting your filters or search term</p>
              <button className="btn-secondary" onClick={clearFilters}>Clear Filters</button>
            </div>
          ) : (
            <div className="products-grid">
              {products.map(p => <ProductCard key={p._id} product={p} />)}
            </div>
          )}

          {/* Pagination */}
          {pages > 1 && (
            <div className="pagination">
              {Array.from({ length: pages }, (_, i) => i + 1).map(p => (
                <button key={p} className={`pagination__btn ${page === p ? 'pagination__btn--active' : ''}`}
                  onClick={() => setParam('page', p)}>{p}</button>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProductsPage;
