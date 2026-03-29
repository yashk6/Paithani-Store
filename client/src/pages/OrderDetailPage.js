import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getOrder } from '../api';
import './OrderDetailPage.css';

const fmt = (p) => `₹${p.toLocaleString('en-IN')}`;

const STEPS = ['Processing', 'Confirmed', 'Shipped', 'Out for Delivery', 'Delivered'];

const OrderDetailPage = () => {
  const { id } = useParams();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getOrder(id)
      .then(res => setOrder(res.data))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <div className="loading-spinner" style={{ minHeight: '60vh' }}><div className="spinner" /></div>;
  if (!order) return <div className="page-container"><h2>Order not found</h2></div>;

  const currentStep = order.orderStatus === 'Cancelled' || order.orderStatus === 'Returned'
    ? -1
    : STEPS.indexOf(order.orderStatus);

  return (
    <div className="order-detail-page page-container">
      <nav className="breadcrumb">
        <Link to="/">Home</Link> <span>/</span>
        <Link to="/orders">My Orders</Link> <span>/</span>
        <span>Order #{order._id.slice(-8).toUpperCase()}</span>
      </nav>

      <div className="order-detail__header">
        <div>
          <h1>Order #{order._id.slice(-8).toUpperCase()}</h1>
          <p>Placed on {new Date(order.createdAt).toLocaleDateString('en-IN', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</p>
        </div>
        <div className={`order-detail__status order-detail__status--${order.orderStatus.toLowerCase().replace(/ /g, '-')}`}>
          {order.orderStatus}
        </div>
      </div>

      {/* Progress Tracker */}
      {currentStep >= 0 && (
        <div className="order-tracker">
          {STEPS.map((step, i) => (
            <div key={step} className={`tracker-step ${i <= currentStep ? 'tracker-step--done' : ''} ${i === currentStep ? 'tracker-step--current' : ''}`}>
              <div className="tracker-step__dot">
                {i < currentStep ? '✓' : i + 1}
              </div>
              <div className="tracker-step__label">{step}</div>
              {i < STEPS.length - 1 && <div className={`tracker-step__line ${i < currentStep ? 'tracker-step__line--done' : ''}`} />}
            </div>
          ))}
        </div>
      )}
      {currentStep === -1 && (
        <div className="order-cancelled-notice">
          ⚠️ This order has been {order.orderStatus.toLowerCase()}
        </div>
      )}

      <div className="order-detail__grid">
        {/* Items */}
        <div className="order-detail__section">
          <h3>Order Items</h3>
          <div className="order-detail__items">
            {order.orderItems.map((item, i) => (
              <div key={i} className="order-detail__item">
                <img src={item.image} alt={item.name} onError={e => { e.target.src = 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=100'; }} />
                <div className="order-detail__item-info">
                  <strong>{item.name}</strong>
                  <span>Quantity: {item.quantity}</span>
                  <span>{fmt(item.price)} each</span>
                </div>
                <strong className="order-detail__item-total">{fmt(item.price * item.quantity)}</strong>
              </div>
            ))}
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          {/* Shipping Address */}
          <div className="order-detail__section">
            <h3>Delivery Address</h3>
            <div className="order-detail__address">
              <strong>{order.shippingAddress.name}</strong>
              <p>{order.shippingAddress.phone}</p>
              <p>{order.shippingAddress.street}</p>
              <p>{order.shippingAddress.city}, {order.shippingAddress.state} – {order.shippingAddress.pincode}</p>
            </div>
          </div>

          {/* Payment */}
          <div className="order-detail__section">
            <h3>Payment Details</h3>
            <div className="order-detail__payment-row"><span>Method</span><strong>{order.paymentMethod}</strong></div>
            <div className="order-detail__payment-row"><span>Status</span><strong>{order.paymentStatus}</strong></div>
            {order.trackingNumber && <div className="order-detail__payment-row"><span>Tracking</span><strong>{order.trackingNumber}</strong></div>}
          </div>

          {/* Price Breakdown */}
          <div className="order-detail__section">
            <h3>Price Breakdown</h3>
            <div className="order-detail__price-rows">
              <div className="order-detail__price-row"><span>Items Total</span><span>{fmt(order.itemsPrice)}</span></div>
              <div className="order-detail__price-row"><span>Shipping</span><span>{order.shippingPrice === 0 ? 'FREE' : fmt(order.shippingPrice)}</span></div>
              <div className="order-detail__price-row"><span>Tax (GST)</span><span>{fmt(order.taxPrice)}</span></div>
              <div className="order-detail__price-row order-detail__price-row--total"><span>Grand Total</span><strong>{fmt(order.totalPrice)}</strong></div>
            </div>
          </div>
        </div>
      </div>

      <div style={{ marginTop: '2rem', display: 'flex', gap: '1rem' }}>
        <Link to="/orders" className="btn-secondary">← Back to Orders</Link>
        <Link to="/products" className="btn-primary"><span>Continue Shopping</span></Link>
      </div>
    </div>
  );
};

export default OrderDetailPage;
