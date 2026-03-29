import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import './Navbar.css';

const Navbar = () => {
  const { user, logout } = useAuth();
  const { cartCount } = useCart();
  const navigate = useNavigate();
  const location = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [userDropdown, setUserDropdown] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => { setMenuOpen(false); }, [location]);

  const handleLogout = () => {
    logout();
    navigate('/');
    setUserDropdown(false);
  };

  const categories = [
    { name: 'Yeola Paithani', path: '/products?category=Yeola Paithani' },
    { name: 'Nashik Paithani', path: '/products?category=Nashik Paithani' },
    { name: 'Bridal', path: '/products?category=Bridal' },
    { name: 'Pure Silk', path: '/products?category=Pure Silk' },
    { name: 'Festival', path: '/products?category=Festival' },
    { name: 'Cotton', path: '/products?category=Cotton Paithani' },
  ];

  return (
    <>
      <div className="top-bar">
        <span>✦ Free shipping on orders above ₹5,000 ✦</span>
        <span>Handwoven in Nashik & Yeola ✦</span>
        <span>100% Authentic Paithani ✦</span>
      </div>

      <nav className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}>
        <div className="navbar__inner">
          {/* Hamburger */}
          <button className="navbar__hamburger" onClick={() => setMenuOpen(!menuOpen)} aria-label="Menu">
            <span></span><span></span><span></span>
          </button>

          {/* Logo */}
          <Link to="/" className="navbar__logo">
            <div className="navbar__logo-icon">✦</div>
            <div className="navbar__logo-text">
              <span className="navbar__logo-main">Paithani</span>
              <span className="navbar__logo-sub">Heritage Silks</span>
            </div>
          </Link>

          {/* Desktop nav */}
          <div className="navbar__nav">
            <Link to="/" className="navbar__link">Home</Link>
            <div className="navbar__dropdown-parent">
              <Link to="/products" className="navbar__link">Collections</Link>
              <div className="navbar__dropdown">
                {categories.map(cat => (
                  <Link key={cat.name} to={cat.path} className="navbar__dropdown-item">
                    {cat.name}
                  </Link>
                ))}
              </div>
            </div>
            <Link to="/products?sort=newest" className="navbar__link">New Arrivals</Link>
            <Link to="/products?isBestseller=true" className="navbar__link">Bestsellers</Link>
          </div>

          {/* Actions */}
          <div className="navbar__actions">
            <Link to="/wishlist" className="navbar__action" title="Wishlist">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
              </svg>
            </Link>

            <Link to="/cart" className="navbar__action navbar__cart" title="Cart">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/>
                <line x1="3" y1="6" x2="21" y2="6"/>
                <path d="M16 10a4 4 0 0 1-8 0"/>
              </svg>
              {cartCount > 0 && <span className="navbar__badge">{cartCount}</span>}
            </Link>

            {user ? (
              <div className="navbar__user" onClick={() => setUserDropdown(!userDropdown)}>
                <div className="navbar__avatar">{user.name?.charAt(0).toUpperCase()}</div>
                {userDropdown && (
                  <div className="navbar__user-dropdown">
                    <div className="navbar__user-name">{user.name}</div>
                    <Link to="/profile">My Profile</Link>
                    <Link to="/orders">My Orders</Link>
                    <Link to="/wishlist">Wishlist</Link>
                    {user.role === 'admin' && <Link to="/admin">Admin Panel</Link>}
                    <button onClick={handleLogout}>Logout</button>
                  </div>
                )}
              </div>
            ) : (
              <Link to="/login" className="navbar__action" title="Login">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
                  <circle cx="12" cy="7" r="4"/>
                </svg>
              </Link>
            )}
          </div>
        </div>

        {/* Mobile Menu */}
        <div className={`navbar__mobile-menu ${menuOpen ? 'navbar__mobile-menu--open' : ''}`}>
          <Link to="/">Home</Link>
          <Link to="/products">All Collections</Link>
          {categories.map(c => <Link key={c.name} to={c.path}>{c.name}</Link>)}
          <Link to="/cart">Cart ({cartCount})</Link>
          <Link to="/wishlist">Wishlist</Link>
          {user ? (
            <>
              <Link to="/orders">My Orders</Link>
              <Link to="/profile">Profile</Link>
              {user.role === 'admin' && <Link to="/admin">Admin Panel</Link>}
              <button onClick={handleLogout} style={{textAlign:'left',background:'none',border:'none',padding:'0.75rem 1.5rem',fontFamily:'inherit',fontSize:'1rem',cursor:'pointer',color:'var(--rich-crimson)'}}>Logout</button>
            </>
          ) : (
            <>
              <Link to="/login">Login</Link>
              <Link to="/register">Register</Link>
            </>
          )}
        </div>
      </nav>
    </>
  );
};

export default Navbar;
