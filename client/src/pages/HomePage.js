import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { getFeaturedProducts, getBestsellers } from '../api';
import ProductCard from '../components/ProductCard';
import './HomePage.css';

const CATEGORIES = [
  { name: 'Yeola Paithani', desc: 'The Jewel of Maharashtra', emoji: '👑', color: '#8b1a1a' },
  { name: 'Bridal Collection', desc: 'Your Perfect Wedding Day', emoji: '🌸', color: '#6b3a2a' },
  { name: 'Pure Silk', desc: 'Unrivalled Elegance', emoji: '🪡', color: '#1b5e6e' },
  { name: 'Festival Wear', desc: 'Celebrate in Style', emoji: '✨', color: '#9a7a30' },
  { name: 'Nashik Paithani', desc: 'Local Heritage Crafts', emoji: '🏺', color: '#2d6a4f' },
  { name: 'Cotton Paithani', desc: 'Everyday Sophistication', emoji: '🌿', color: '#5c4a3a' },
];

const TESTIMONIALS = [
  { name: 'Priya Kulkarni', city: 'Pune', text: 'The Paithani saree I ordered was absolutely breathtaking. The gold zari work was even more beautiful in person. Received so many compliments at my cousin\'s wedding!', rating: 5 },
  { name: 'Meena Deshmukh', city: 'Mumbai', text: 'Exceptional quality and packaging. The saree arrived safely wrapped in silk cloth. This is truly an heirloom piece I\'ll pass on to my daughter.', rating: 5 },
  { name: 'Anjali Patil', city: 'Nashik', text: 'Being from Nashik, I know authentic Paithani. These are the real deal — you can feel the difference in the silk and the hand-woven zari. Highly recommend!', rating: 5 },
];

const HomePage = () => {
  const [featured, setFeatured] = useState([]);
  const [bestsellers, setBestsellers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    Promise.all([getFeaturedProducts(), getBestsellers()])
      .then(([f, b]) => { setFeatured(f.data); setBestsellers(b.data); })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    if (search.trim()) navigate(`/products?search=${encodeURIComponent(search)}`);
  };

  return (
    <div className="homepage">
      {/* Hero */}
      <section className="hero">
        <div className="hero__bg">
          <div className="hero__pattern"></div>
        </div>
        <div className="hero__content">
          <p className="hero__tagline">✦ Handwoven in Maharashtra Since Centuries ✦</p>
          <h1 className="hero__title">
            The Art of<br />
            <em>Paithani</em><br />
            Heritage
          </h1>
          <p className="hero__subtitle">
            Every thread tells a story. Discover authentic handwoven Paithani sarees 
            crafted by master weavers of Nashik and Yeola.
          </p>
          <div className="hero__actions">
            <Link to="/products" className="btn-primary"><span>Explore Collections</span></Link>
            <Link to="/products?category=Bridal" className="btn-secondary">Bridal Sarees</Link>
          </div>
          <form className="hero__search" onSubmit={handleSearch}>
            <input
              type="text"
              placeholder="Search by color, design, occasion..."
              value={search}
              onChange={e => setSearch(e.target.value)}
            />
            <button type="submit">Search</button>
          </form>
        </div>
        <div className="hero__scroll-hint">
          <span>Scroll</span>
          <div className="hero__scroll-line"></div>
        </div>
      </section>

      {/* Trust Strip */}
      <section className="trust-strip">
        <div className="trust-strip__inner">
          {[
            { icon: '🪡', title: '100% Handwoven', desc: 'By master weavers' },
            { icon: '✨', title: 'Pure Silk & Zari', desc: 'Certified authentic' },
            { icon: '📦', title: 'Free Shipping', desc: 'On orders above ₹5,000' },
            { icon: '🔄', title: 'Easy Returns', desc: '7-day return policy' },
            { icon: '🔒', title: 'Secure Payment', desc: 'UPI, Cards, COD' },
          ].map(item => (
            <div key={item.title} className="trust-strip__item">
              <span className="trust-strip__icon">{item.icon}</span>
              <div>
                <strong>{item.title}</strong>
                <span>{item.desc}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Categories */}
      <section className="section categories-section">
        <div className="page-container">
          <div className="section-header">
            <h2>Our Collections</h2>
            <div className="divider"><span className="divider-icon">✦</span></div>
            <p>Explore our curated range of authentic Paithani sarees for every occasion</p>
          </div>
          <div className="categories-grid">
            {CATEGORIES.map(cat => (
              <Link
                key={cat.name}
                to={`/products?category=${encodeURIComponent(cat.name)}`}
                className="category-card"
                style={{ '--cat-color': cat.color }}
              >
                <div className="category-card__emoji">{cat.emoji}</div>
                <h3 className="category-card__name">{cat.name}</h3>
                <p className="category-card__desc">{cat.desc}</p>
                <span className="category-card__link">Explore →</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="section featured-section">
        <div className="page-container">
          <div className="section-header">
            <h2>Featured Sarees</h2>
            <div className="divider"><span className="divider-icon">✦</span></div>
            <p>Handpicked masterpieces from our finest collection</p>
          </div>
          {loading ? (
            <div className="loading-spinner"><div className="spinner" /></div>
          ) : (
            <div className="products-grid">
              {featured.slice(0, 4).map(p => <ProductCard key={p._id} product={p} />)}
            </div>
          )}
          <div style={{ textAlign: 'center', marginTop: '2.5rem' }}>
            <Link to="/products" className="btn-secondary">View All Collections</Link>
          </div>
        </div>
      </section>

      {/* Heritage Banner */}
      <section className="heritage-banner">
        <div className="heritage-banner__content">
          <span className="heritage-banner__tag">Our Promise</span>
          <h2>Authentic Paithani, Straight from the Loom</h2>
          <p>
            Each Paithani saree is woven on traditional handlooms by artisans who have inherited 
            this craft over generations. The intricate tapestry weave technique creates the 
            signature iridescent effect — a mark of genuine Paithani craftsmanship.
          </p>
          <div className="heritage-banner__stats">
            <div><strong>500+</strong><span>Designs</span></div>
            <div><strong>50+</strong><span>Master Weavers</span></div>
            <div><strong>10,000+</strong><span>Happy Customers</span></div>
            <div><strong>25+</strong><span>Years of Heritage</span></div>
          </div>
          <Link to="/products" className="btn-gold">Shop Authentic Paithani</Link>
        </div>
      </section>

      {/* Bestsellers */}
      <section className="section">
        <div className="page-container">
          <div className="section-header">
            <h2>Bestsellers</h2>
            <div className="divider"><span className="divider-icon">✦</span></div>
            <p>Our most loved sarees — chosen by thousands of discerning customers</p>
          </div>
          {loading ? (
            <div className="loading-spinner"><div className="spinner" /></div>
          ) : (
            <div className="products-grid">
              {bestsellers.slice(0, 4).map(p => <ProductCard key={p._id} product={p} />)}
            </div>
          )}
        </div>
      </section>

      {/* Testimonials */}
      <section className="section testimonials-section">
        <div className="page-container">
          <div className="section-header">
            <h2>What Our Customers Say</h2>
            <div className="divider"><span className="divider-icon">✦</span></div>
          </div>
          <div className="testimonials-grid">
            {TESTIMONIALS.map((t, i) => (
              <div key={i} className="testimonial-card">
                <div className="testimonial-card__stars">{'★'.repeat(t.rating)}</div>
                <blockquote className="testimonial-card__text">"{t.text}"</blockquote>
                <div className="testimonial-card__author">
                  <div className="testimonial-card__avatar">{t.name[0]}</div>
                  <div>
                    <strong>{t.name}</strong>
                    <span>{t.city}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="newsletter-section">
        <div className="newsletter-section__content">
          <h2>Join the Paithani Circle</h2>
          <p>Be the first to know about new collections, weaver stories, and exclusive offers</p>
          <form className="newsletter-form" onSubmit={e => e.preventDefault()}>
            <input type="email" placeholder="Your email address" />
            <button type="submit" className="btn-gold">Subscribe</button>
          </form>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
