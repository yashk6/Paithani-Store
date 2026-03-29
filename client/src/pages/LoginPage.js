import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';
import './AuthPages.css';

const LoginPage = () => {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from?.pathname || '/';
  const [form, setForm] = useState({ email: '', password: '' });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await login(form.email, form.password);
      toast.success('Welcome back!');
      navigate(from, { replace: true });
    } catch (err) {
      toast.error(err.response?.data?.message || 'Login failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-page__ornament">
        <div className="auth-page__pattern" />
      </div>
      <div className="auth-card">
        <div className="auth-card__header">
          <div className="auth-card__logo">✦</div>
          <h1>Welcome Back</h1>
          <p>Sign in to your Paithani Heritage account</p>
        </div>
        <form onSubmit={handleSubmit} className="auth-form">
          <div className="form-group">
            <label>Email Address</label>
            <input
              type="email" required
              placeholder="your@email.com"
              value={form.email}
              onChange={e => setForm(f => ({ ...f, email: e.target.value }))}
            />
          </div>
          <div className="form-group">
            <label>Password</label>
            <input
              type="password" required
              placeholder="Your password"
              value={form.password}
              onChange={e => setForm(f => ({ ...f, password: e.target.value }))}
            />
          </div>
          <button type="submit" className="btn-primary auth-submit" disabled={loading}>
            <span>{loading ? 'Signing in...' : 'Sign In'}</span>
          </button>
        </form>
        <div className="auth-card__footer">
          <p>Don't have an account? <Link to="/register">Create one</Link></p>
        </div>
        <div className="auth-card__demo">
          <p>Demo Admin: <strong>admin@paithani.com</strong> / <strong>admin123</strong></p>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
