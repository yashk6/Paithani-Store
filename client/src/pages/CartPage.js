import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import './CartPage.css';

const fmt = (p) => `₹${p.toLocaleString('en-IN')}`;

const CartPage = () => {
  const { cart, cartTotal, cartCount, updateItem, removeItem, emptyCart, cartLoading } = useCart();

  const shipping = cartTotal > 5000 ? 0 : 150;
  const tax = Math.round(cartTotal * 0.05);
  const total = cartTotal + shipping + tax;

  if (cartLoading) return <div className="loading-spinner" style={{ minHeight: '60vh' }}><div className="spinner" /></div>;

  return (
    <div className="cart-page page-container">
      <div className="section-header" style={{ textAlign: 'left' }}>
        <h1 style={{ fontSize: 'clamp(1.5rem, 3vw, 2.2rem)', color: 'var(--deep-maroon)' }}>Shopping Cart</h1>
        <p style={{ fontStyle: 'italic', color: 'var(--silk-brown)' }}>{cartCount} item{cartCount !== 1 ? 's' : ''}</p>
      </div>

      {cart.items?.length === 0 ? (
        <div className="cart-empty">
          <div className="cart-empty__icon">🛍️</div>
          <h2>Your cart is empty</h2>
          <p>Discover our exquisite collection of handwoven Paithani sarees</p>
          <Link to="/products" className="btn-primary"><span>Browse Collections</span></Link>
        </div>
      ) : (
        <div className="cart-layout">
          {/* Items */}
          <div className="cart-items">
            <div className="cart-items__header">
              <button className="clear-cart-btn" onClick={emptyCart}>Clear Cart</button>
            </div>

            {cart.items.map(item => {
              const product = item.product;
              if (!product) return null;
              const price = product.discountPrice > 0 ? product.discountPrice : product.price;
              return (
                <div key={item._id} className="cart-item">
                  <Link to={`/products/${product._id}`} className="cart-item__img">
                    <img src={product.images?.[0] || ''} alt={product.name} />
                  </Link>
                  <div className="cart-item__details">
                    <div className="cart-item__category">{product.category}</div>
                    <Link to={`/products/${product._id}`} className="cart-item__name">{product.name}</Link>
                    <div className="cart-item__meta">{product.color} · {product.zariType}</div>
                    <div className="cart-item__price">
                      {fmt(price)}
                      {product.discountPrice > 0 && <span className="price-original" style={{ fontSize: '0.85rem' }}>{fmt(product.price)}</span>}
                    </div>
                  </div>
                  <div className="cart-item__actions">
                    <div className="qty-control">
                      <button onClick={() => updateItem(product._id, item.quantity - 1)}>−</button>
                      <span>{item.quantity}</span>
                      <button onClick={() => updateItem(product._id, item.quantity + 1)}>+</button>
                    </div>
                    <div className="cart-item__subtotal">{fmt(price * item.quantity)}</div>
                    <button className="cart-item__remove" onClick={() => removeItem(product._id)} title="Remove">✕</button>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Summary */}
          <div className="cart-summary">
            <h3>Order Summary</h3>
            <div className="cart-summary__rows">
              <div className="cart-summary__row"><span>Subtotal</span><span>{fmt(cartTotal)}</span></div>
              <div className="cart-summary__row"><span>Shipping</span><span>{shipping === 0 ? <span style={{ color: 'var(--peacock-green)' }}>FREE</span> : fmt(shipping)}</span></div>
              <div className="cart-summary__row"><span>GST (5%)</span><span>{fmt(tax)}</span></div>
              {shipping > 0 && <p className="cart-summary__free-shipping">Add {fmt(5000 - cartTotal)} more for free shipping</p>}
            </div>
            <div className="cart-summary__total">
              <span>Total</span>
              <span>{fmt(total)}</span>
            </div>
            <Link to="/checkout" className="btn-primary" style={{ display: 'block', textAlign: 'center', marginTop: '1rem' }}>
              <span>Proceed to Checkout</span>
            </Link>
            <Link to="/products" className="btn-secondary" style={{ display: 'block', textAlign: 'center', marginTop: '0.75rem' }}>
              Continue Shopping
            </Link>
            <div className="cart-summary__secure">🔒 Secure Checkout · Multiple Payment Options</div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CartPage;
