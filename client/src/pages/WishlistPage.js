import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getWishlist } from '../api';
import ProductCard from '../components/ProductCard';
import { useAuth } from '../context/AuthContext';

const WishlistPage = () => {
  const { user } = useAuth();
  const [wishlist, setWishlist] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) { setLoading(false); return; }
    getWishlist()
      .then(res => setWishlist(res.data))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [user]);

  if (loading) return <div className="loading-spinner" style={{ minHeight: '60vh' }}><div className="spinner" /></div>;

  return (
    <div className="page-container" style={{ padding: '2rem 1.5rem 4rem' }}>
      <div style={{ marginBottom: '2rem' }}>
        <h1 style={{ fontFamily: "'Cinzel', serif", fontSize: '2rem', color: 'var(--deep-maroon)', marginBottom: '0.25rem' }}>My Wishlist</h1>
        <p style={{ color: 'var(--silk-brown)', fontStyle: 'italic' }}>{wishlist.length} saved item{wishlist.length !== 1 ? 's' : ''}</p>
      </div>

      {!user ? (
        <div style={{ textAlign: 'center', padding: '4rem 2rem' }}>
          <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>♡</div>
          <h2 style={{ fontFamily: "'Cinzel', serif", marginBottom: '0.75rem', color: 'var(--deep-maroon)' }}>Please Sign In</h2>
          <p style={{ color: 'var(--silk-brown)', marginBottom: '1.5rem' }}>Login to view and manage your wishlist</p>
          <Link to="/login" className="btn-primary"><span>Sign In</span></Link>
        </div>
      ) : wishlist.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '4rem 2rem' }}>
          <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>♡</div>
          <h2 style={{ fontFamily: "'Cinzel', serif", marginBottom: '0.75rem', color: 'var(--deep-maroon)' }}>Your Wishlist is Empty</h2>
          <p style={{ color: 'var(--silk-brown)', marginBottom: '1.5rem' }}>Save your favourite Paithani sarees for later</p>
          <Link to="/products" className="btn-primary"><span>Browse Collections</span></Link>
        </div>
      ) : (
        <div className="products-grid">
          {wishlist.map(p => <ProductCard key={p._id} product={p} />)}
        </div>
      )}
    </div>
  );
};

export default WishlistPage;
