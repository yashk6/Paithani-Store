import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { toggleWishlist } from '../api';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';
import './ProductCard.css';

const renderStars = (rating) => {
  const full = Math.floor(rating);
  const half = rating % 1 >= 0.5;
  return '★'.repeat(full) + (half ? '½' : '') + '☆'.repeat(5 - full - (half ? 1 : 0));
};

const formatPrice = (p) => `₹${p.toLocaleString('en-IN')}`;

const ProductCard = ({ product }) => {
  const { addItem } = useCart();
  const { user } = useAuth();
  const [wishlisted, setWishlisted] = useState(false);
  const [imgLoaded, setImgLoaded] = useState(false);

  const price = product.discountPrice > 0 ? product.discountPrice : product.price;
  const discount = product.discountPrice > 0
    ? Math.round(((product.price - product.discountPrice) / product.price) * 100)
    : 0;

  const handleWishlist = async (e) => {
    e.preventDefault();
    if (!user) { toast.error('Please login to save to wishlist'); return; }
    try {
      await toggleWishlist(product._id);
      setWishlisted(w => !w);
      toast.success(wishlisted ? 'Removed from wishlist' : 'Added to wishlist');
    } catch { toast.error('Failed'); }
  };

  const handleAddToCart = (e) => {
    e.preventDefault();
    addItem(product._id);
  };

  return (
    <Link to={`/products/${product._id}`} className="product-card">
      <div className="product-card__image-wrap">
        {!imgLoaded && <div className="product-card__img-placeholder" />}
        <img
          src={product.images?.[0] || 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=600'}
          alt={product.name}
          className={`product-card__img ${imgLoaded ? 'product-card__img--loaded' : ''}`}
          onLoad={() => setImgLoaded(true)}
        />
        {/* Badges */}
        <div className="product-card__badges">
          {product.isNew && <span className="badge badge-new">New</span>}
          {product.isBestseller && <span className="badge badge-bestseller">Bestseller</span>}
          {discount > 0 && <span className="badge badge-sale">{discount}% Off</span>}
        </div>
        {/* Wishlist */}
        <button className={`product-card__wishlist ${wishlisted ? 'product-card__wishlist--active' : ''}`} onClick={handleWishlist} aria-label="Wishlist">
          {wishlisted ? '♥' : '♡'}
        </button>
        {/* Quick add overlay */}
        <div className="product-card__overlay">
          <button className="product-card__add-btn" onClick={handleAddToCart}>
            Add to Cart
          </button>
        </div>
      </div>

      <div className="product-card__info">
        <div className="product-card__category">{product.category}</div>
        <h3 className="product-card__name">{product.name}</h3>
        <div className="product-card__meta">
          <span className="product-card__color">● {product.color}</span>
          <span className="product-card__zari">{product.zariType}</span>
        </div>
        <div className="product-card__stars">
          <span className="stars">{renderStars(product.rating)}</span>
          <span className="product-card__reviews">({product.numReviews})</span>
        </div>
        <div className="product-card__price">
          {product.discountPrice > 0 ? (
            <>
              <span className="price-discount">{formatPrice(product.discountPrice)}</span>
              <span className="price-original">{formatPrice(product.price)}</span>
            </>
          ) : (
            <span className="price-regular">{formatPrice(product.price)}</span>
          )}
        </div>
      </div>
    </Link>
  );
};

export default ProductCard;
