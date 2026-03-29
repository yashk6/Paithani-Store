import React from 'react';
import { Link } from 'react-router-dom';
import './Footer.css';

const Footer = () => (
  <footer className="footer">
    <div className="footer__ornament">
      <span>✦</span>
      <div className="footer__ornament-line"></div>
      <span>✦</span>
    </div>

    <div className="footer__main">
      <div className="footer__brand">
        <h3 className="footer__logo">Paithani Heritage Silks</h3>
        <p>Preserving the ancient art of Paithani weaving since generations. Every saree is a masterpiece handcrafted by skilled weavers of Nashik and Yeola.</p>
        <div className="footer__socials">
          <a href="#!" aria-label="Instagram">📷</a>
          <a href="#!" aria-label="Facebook">📘</a>
          <a href="#!" aria-label="Pinterest">📌</a>
          <a href="#!" aria-label="YouTube">▶️</a>
        </div>
      </div>

      <div className="footer__col">
        <h4>Collections</h4>
        <ul>
          <li><Link to="/products?category=Yeola Paithani">Yeola Paithani</Link></li>
          <li><Link to="/products?category=Nashik Paithani">Nashik Paithani</Link></li>
          <li><Link to="/products?category=Bridal">Bridal Collection</Link></li>
          <li><Link to="/products?category=Pure Silk">Pure Silk</Link></li>
          <li><Link to="/products?category=Festival">Festival Wear</Link></li>
          <li><Link to="/products?category=Cotton Paithani">Cotton Paithani</Link></li>
        </ul>
      </div>

      <div className="footer__col">
        <h4>Customer Care</h4>
        <ul>
          <li><Link to="/orders">Track Your Order</Link></li>
          <li><a href="#!">Shipping Policy</a></li>
          <li><a href="#!">Return & Exchange</a></li>
          <li><a href="#!">Care Instructions</a></li>
          <li><a href="#!">Authenticity Guarantee</a></li>
          <li><a href="#!">Contact Us</a></li>
        </ul>
      </div>

      <div className="footer__col">
        <h4>Contact Us</h4>
        <address>
          <p>📍 Paithani Heritage Silks<br />Gangapur Road, Nashik - 422013<br />Maharashtra, India</p>
          <p>📞 +91 98765 43210</p>
          <p>✉️ care@paithaniheritage.in</p>
          <p>🕐 Mon–Sat: 10am – 7pm</p>
        </address>
        <div className="footer__payments">
          <span>💳</span><span>🏦</span><span>📱</span><span>💰</span>
        </div>
      </div>
    </div>

    <div className="footer__bottom">
      <p>© {new Date().getFullYear()} Paithani Heritage Silks. All rights reserved.</p>
      <p>Handcrafted with ❤️ in Nashik, Maharashtra</p>
    </div>
  </footer>
);

export default Footer;
