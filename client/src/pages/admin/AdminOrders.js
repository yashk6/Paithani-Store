import React, { useEffect, useState } from 'react';
import { getAllOrders, updateOrderStatus } from '../../api';
import toast from 'react-hot-toast';
import './Admin.css';

const fmt = (p) => `₹${Number(p).toLocaleString('en-IN')}`;
const STATUSES = ['Processing', 'Confirmed', 'Shipped', 'Out for Delivery', 'Delivered', 'Cancelled', 'Returned'];

const AdminOrders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('');
  const [updating, setUpdating] = useState(null);
  const [trackingInputs, setTrackingInputs] = useState({});

  const fetchOrders = async () => {
    setLoading(true);
    try {
      const res = await getAllOrders();
      setOrders(res.data);
    } catch (err) { console.error(err); }
    finally { setLoading(false); }
  };

  useEffect(() => { fetchOrders(); }, []);

  const handleStatusUpdate = async (orderId, orderStatus) => {
    setUpdating(orderId);
    try {
      await updateOrderStatus(orderId, { orderStatus, trackingNumber: trackingInputs[orderId] || '' });
      toast.success(`Order status updated to "${orderStatus}"`);
      fetchOrders();
    } catch { toast.error('Update failed'); }
    finally { setUpdating(null); }
  };

  const filtered = filter ? orders.filter(o => o.orderStatus === filter) : orders;

  return (
    <div className="admin-page page-container">
      <div className="admin-header">
        <div>
          <h1>Orders</h1>
          <p>{orders.length} total orders</p>
        </div>
      </div>

      {/* Filter tabs */}
      <div className="admin-filter-tabs">
        <button className={`admin-filter-tab ${!filter ? 'active' : ''}`} onClick={() => setFilter('')}>All ({orders.length})</button>
        {STATUSES.map(s => {
          const count = orders.filter(o => o.orderStatus === s).length;
          return count > 0 ? (
            <button key={s} className={`admin-filter-tab ${filter === s ? 'active' : ''}`} onClick={() => setFilter(s)}>{s} ({count})</button>
          ) : null;
        })}
      </div>

      {loading ? <div className="loading-spinner"><div className="spinner" /></div> : (
        <div className="admin-orders-list">
          {filtered.map(order => (
            <div key={order._id} className="admin-order-card">
              <div className="admin-order-card__header">
                <div>
                  <span className="admin-order-id">#{order._id.slice(-8).toUpperCase()}</span>
                  <span className="admin-order-date">{new Date(order.createdAt).toLocaleDateString('en-IN', { day:'numeric', month:'short', year:'numeric' })}</span>
                </div>
                <div className="admin-order-customer">
                  <strong>{order.user?.name || 'N/A'}</strong>
                  <span>{order.user?.email}</span>
                </div>
                <div>
                  <strong className="admin-order-total">{fmt(order.totalPrice)}</strong>
                  <span className="admin-order-payment">{order.paymentMethod} · {order.paymentStatus}</span>
                </div>
                <span className={`table-status table-status--${order.orderStatus.toLowerCase().replace(/ /g,'-')}`}>{order.orderStatus}</span>
              </div>

              <div className="admin-order-card__items">
                {order.orderItems.map((item, i) => (
                  <div key={i} className="admin-order-item">
                    <img src={item.image} alt={item.name} onError={e => { e.target.style.display='none'; }} />
                    <span>{item.name}</span>
                    <span>×{item.quantity}</span>
                    <span>{fmt(item.price * item.quantity)}</span>
                  </div>
                ))}
              </div>

              <div className="admin-order-card__address">
                <strong>Ship to:</strong> {order.shippingAddress.name}, {order.shippingAddress.street}, {order.shippingAddress.city}, {order.shippingAddress.state} – {order.shippingAddress.pincode} · {order.shippingAddress.phone}
              </div>

              <div className="admin-order-card__controls">
                <input
                  className="admin-tracking-input"
                  type="text"
                  placeholder="Tracking number (optional)"
                  value={trackingInputs[order._id] || order.trackingNumber || ''}
                  onChange={e => setTrackingInputs(t => ({ ...t, [order._id]: e.target.value }))}
                />
                <select
                  className="admin-status-select"
                  defaultValue={order.orderStatus}
                  onChange={e => handleStatusUpdate(order._id, e.target.value)}
                  disabled={updating === order._id}
                >
                  {STATUSES.map(s => <option key={s} value={s}>{s}</option>)}
                </select>
                {updating === order._id && <span className="admin-updating">Updating...</span>}
              </div>
            </div>
          ))}
          {filtered.length === 0 && (
            <div className="admin-empty">
              <p>No orders with status "{filter}"</p>
              <button className="btn-secondary" onClick={() => setFilter('')}>Show All</button>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default AdminOrders;
