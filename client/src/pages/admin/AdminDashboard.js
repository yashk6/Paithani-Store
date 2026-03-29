import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getAllOrders, getProducts } from '../../api';
import './Admin.css';

const fmt = (p) => `₹${Number(p).toLocaleString('en-IN')}`;

const AdminDashboard = () => {
  const [orders, setOrders] = useState([]);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([getAllOrders(), getProducts({ limit: 100 })])
      .then(([o, p]) => { setOrders(o.data); setProducts(p.data.products); })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  const totalRevenue = orders.filter(o => o.orderStatus !== 'Cancelled').reduce((acc, o) => acc + o.totalPrice, 0);
  const pendingOrders = orders.filter(o => ['Processing', 'Confirmed'].includes(o.orderStatus)).length;
  const lowStock = products.filter(p => p.stock <= 3).length;

  const stats = [
    { label: 'Total Revenue', value: fmt(totalRevenue), icon: '💰', color: '#2d6a4f' },
    { label: 'Total Orders', value: orders.length, icon: '📦', color: '#1b5e6e' },
    { label: 'Pending Orders', value: pendingOrders, icon: '⏳', color: '#9a7a30' },
    { label: 'Total Products', value: products.length, icon: '🪡', color: '#6b3a2a' },
    { label: 'Low Stock Items', value: lowStock, icon: '⚠️', color: '#8b1a1a' },
  ];

  if (loading) return <div className="loading-spinner" style={{ minHeight: '60vh' }}><div className="spinner" /></div>;

  return (
    <div className="admin-page page-container">
      <div className="admin-header">
        <div>
          <h1>Admin Dashboard</h1>
          <p>Paithani Heritage Silks — Store Management</p>
        </div>
        <div className="admin-header__links">
          <Link to="/admin/products" className="btn-secondary">Manage Products</Link>
          <Link to="/admin/orders" className="btn-primary"><span>Manage Orders</span></Link>
        </div>
      </div>

      {/* Stats */}
      <div className="admin-stats">
        {stats.map(s => (
          <div key={s.label} className="admin-stat-card" style={{ borderTopColor: s.color }}>
            <div className="admin-stat-card__icon">{s.icon}</div>
            <div className="admin-stat-card__value">{s.value}</div>
            <div className="admin-stat-card__label">{s.label}</div>
          </div>
        ))}
      </div>

      {/* Recent Orders */}
      <div className="admin-section">
        <div className="admin-section__header">
          <h2>Recent Orders</h2>
          <Link to="/admin/orders" className="admin-view-all">View All →</Link>
        </div>
        <div className="admin-table-wrap">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Order ID</th>
                <th>Customer</th>
                <th>Items</th>
                <th>Total</th>
                <th>Payment</th>
                <th>Status</th>
                <th>Date</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {orders.slice(0, 8).map(order => (
                <tr key={order._id}>
                  <td>#{order._id.slice(-8).toUpperCase()}</td>
                  <td>{order.user?.name || 'N/A'}</td>
                  <td>{order.orderItems.length}</td>
                  <td>{fmt(order.totalPrice)}</td>
                  <td><span className="table-badge">{order.paymentMethod}</span></td>
                  <td><span className={`table-status table-status--${order.orderStatus.toLowerCase().replace(/ /g,'-')}`}>{order.orderStatus}</span></td>
                  <td>{new Date(order.createdAt).toLocaleDateString('en-IN')}</td>
                  <td><Link to={`/orders/${order._id}`} className="table-link">View</Link></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Low Stock */}
      {lowStock > 0 && (
        <div className="admin-section">
          <div className="admin-section__header">
            <h2>⚠️ Low Stock Alert</h2>
            <Link to="/admin/products" className="admin-view-all">Manage →</Link>
          </div>
          <div className="admin-table-wrap">
            <table className="admin-table">
              <thead>
                <tr><th>Product</th><th>Category</th><th>Price</th><th>Stock</th></tr>
              </thead>
              <tbody>
                {products.filter(p => p.stock <= 3).map(p => (
                  <tr key={p._id} style={{ background: p.stock === 0 ? 'rgba(139,26,26,0.05)' : '' }}>
                    <td>{p.name}</td>
                    <td>{p.category}</td>
                    <td>{fmt(p.price)}</td>
                    <td><span style={{ color: p.stock === 0 ? 'var(--rich-crimson)' : 'var(--gold-dark)', fontWeight: 600 }}>{p.stock === 0 ? 'Out of Stock' : `${p.stock} left`}</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminDashboard;
