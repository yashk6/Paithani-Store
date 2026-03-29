import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getMyOrders } from '../api';
import './OrdersPage.css';

const fmt = (p) => `₹${p.toLocaleString('en-IN')}`;

const STATUS_COLORS = {
  Processing: '#9a7a30',
  Confirmed: '#1b5e6e',
  Shipped: '#2d6a4f',
  'Out for Delivery': '#6b3a2a',
  Delivered: '#2d6a4f',
  Cancelled: '#8b1a1a',
  Returned: '#5c4a3a',
};

const OrdersPage = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getMyOrders()
      .then(res => setOrders(res.data))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <div className="loading-spinner" style={{ minHeight: '60vh' }}><div className="spinner" /></div>;

  return (
    <div className="orders-page page-container">
      <div className="orders-page__header">
        <h1>My Orders</h1>
        <p>{orders.length} order{orders.length !== 1 ? 's' : ''} placed</p>
      </div>

      {orders.length === 0 ? (
        <div className="orders-empty">
          <div className="orders-empty__icon">📦</div>
          <h2>No Orders Yet</h2>
          <p>Start exploring our exquisite Paithani collection</p>
          <Link to="/products" className="btn-primary"><span>Browse Sarees</span></Link>
        </div>
      ) : (
        <div className="orders-list">
          {orders.map(order => (
            <div key={order._id} className="order-card">
              <div className="order-card__header">
                <div className="order-card__id">
                  <span className="order-card__label">Order ID</span>
                  <span className="order-card__value">#{order._id.slice(-8).toUpperCase()}</span>
                </div>
                <div className="order-card__date">
                  <span className="order-card__label">Placed On</span>
                  <span className="order-card__value">{new Date(order.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })}</span>
                </div>
                <div className="order-card__total">
                  <span className="order-card__label">Total</span>
                  <span className="order-card__value">{fmt(order.totalPrice)}</span>
                </div>
                <div className="order-card__status">
                  <span className="status-badge" style={{ background: STATUS_COLORS[order.orderStatus] || '#999' }}>
                    {order.orderStatus}
                  </span>
                </div>
              </div>

              <div className="order-card__items">
                {order.orderItems.map((item, i) => (
                  <div key={i} className="order-card__item">
                    <img src={item.image} alt={item.name} onError={e => { e.target.src = 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=100'; }} />
                    <div className="order-card__item-info">
                      <strong>{item.name}</strong>
                      <span>Qty: {item.quantity} · {fmt(item.price)} each</span>
                    </div>
                    <span className="order-card__item-total">{fmt(item.price * item.quantity)}</span>
                  </div>
                ))}
              </div>

              <div className="order-card__footer">
                <div className="order-card__payment">
                  <span>{order.paymentMethod}</span>
                  <span className={`payment-status payment-status--${order.paymentStatus.toLowerCase()}`}>{order.paymentStatus}</span>
                </div>
                <Link to={`/orders/${order._id}`} className="btn-secondary" style={{ fontSize: '0.78rem', padding: '8px 18px' }}>
                  View Details
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default OrdersPage;
