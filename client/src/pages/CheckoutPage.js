import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { createOrder } from '../api';
import toast from 'react-hot-toast';
import './CheckoutPage.css';

const fmt = (p) => `₹${p.toLocaleString('en-IN')}`;

const CheckoutPage = () => {
  const { cart, cartTotal, emptyCart } = useCart();
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);

  const [address, setAddress] = useState({ name: '', phone: '', street: '', city: '', state: '', pincode: '' });
  const [payment, setPayment] = useState('COD');

  const shipping = cartTotal > 5000 ? 0 : 150;
  const tax = Math.round(cartTotal * 0.05);
  const total = cartTotal + shipping + tax;

  const handleAddressSubmit = (e) => {
    e.preventDefault();
    const { name, phone, street, city, state, pincode } = address;
    if (!name || !phone || !street || !city || !state || !pincode) { toast.error('Please fill all address fields'); return; }
    setStep(2);
  };

  const handlePlaceOrder = async () => {
    setLoading(true);
    try {
      const res = await createOrder({ shippingAddress: address, paymentMethod: payment });
      await emptyCart();
      toast.success('Order placed successfully!');
      navigate(`/orders/${res.data._id}`);
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to place order');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="checkout-page page-container">
      <h1 className="checkout-page__title">Checkout</h1>

      {/* Steps */}
      <div className="checkout-steps">
        {['Delivery Address', 'Payment', 'Confirm Order'].map((s, i) => (
          <div key={s} className={`checkout-step ${step === i+1 ? 'checkout-step--active' : step > i+1 ? 'checkout-step--done' : ''}`}>
            <div className="checkout-step__num">{step > i+1 ? '✓' : i+1}</div>
            <span>{s}</span>
          </div>
        ))}
      </div>

      <div className="checkout-layout">
        <div className="checkout-form-area">
          {/* Step 1: Address */}
          {step === 1 && (
            <form className="checkout-form" onSubmit={handleAddressSubmit}>
              <h3>Delivery Address</h3>
              <div className="form-row">
                <div className="form-group">
                  <label>Full Name</label>
                  <input value={address.name} onChange={e => setAddress(a => ({...a, name: e.target.value}))} placeholder="Recipient's full name" />
                </div>
                <div className="form-group">
                  <label>Phone Number</label>
                  <input value={address.phone} onChange={e => setAddress(a => ({...a, phone: e.target.value}))} placeholder="+91 XXXXX XXXXX" />
                </div>
              </div>
              <div className="form-group">
                <label>Street Address</label>
                <textarea rows="2" value={address.street} onChange={e => setAddress(a => ({...a, street: e.target.value}))} placeholder="House/Flat no., Street, Area, Landmark" />
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label>City</label>
                  <input value={address.city} onChange={e => setAddress(a => ({...a, city: e.target.value}))} placeholder="City" />
                </div>
                <div className="form-group">
                  <label>State</label>
                  <select value={address.state} onChange={e => setAddress(a => ({...a, state: e.target.value}))}>
                    <option value="">Select State</option>
                    {['Maharashtra','Gujarat','Karnataka','Rajasthan','Delhi','Tamil Nadu','Telangana','West Bengal','Uttar Pradesh','Punjab','Kerala','Madhya Pradesh','Other'].map(s => <option key={s}>{s}</option>)}
                  </select>
                </div>
                <div className="form-group">
                  <label>PIN Code</label>
                  <input value={address.pincode} onChange={e => setAddress(a => ({...a, pincode: e.target.value}))} placeholder="PIN Code" maxLength="6" />
                </div>
              </div>
              <button type="submit" className="btn-primary" style={{ width: '100%', marginTop: '1rem' }}><span>Continue to Payment</span></button>
            </form>
          )}

          {/* Step 2: Payment */}
          {step === 2 && (
            <div className="checkout-form">
              <h3>Payment Method</h3>
              <div className="payment-options">
                {[
                  { value: 'COD', label: 'Cash on Delivery', icon: '💰', desc: 'Pay when your order arrives' },
                  { value: 'UPI', label: 'UPI Payment', icon: '📱', desc: 'Google Pay, PhonePe, Paytm' },
                  { value: 'Card', label: 'Credit / Debit Card', icon: '💳', desc: 'Visa, Mastercard, RuPay' },
                  { value: 'Net Banking', label: 'Net Banking', icon: '🏦', desc: 'All major banks' },
                ].map(opt => (
                  <label key={opt.value} className={`payment-option ${payment === opt.value ? 'payment-option--active' : ''}`}>
                    <input type="radio" name="payment" value={opt.value} checked={payment === opt.value} onChange={() => setPayment(opt.value)} />
                    <span className="payment-option__icon">{opt.icon}</span>
                    <div>
                      <strong>{opt.label}</strong>
                      <span>{opt.desc}</span>
                    </div>
                  </label>
                ))}
              </div>
              <div className="checkout-form__nav">
                <button className="btn-secondary" onClick={() => setStep(1)}>← Back</button>
                <button className="btn-primary" onClick={() => setStep(3)}><span>Review Order</span></button>
              </div>
            </div>
          )}

          {/* Step 3: Confirm */}
          {step === 3 && (
            <div className="checkout-form">
              <h3>Order Confirmation</h3>
              <div className="confirm-section">
                <h4>Delivering to</h4>
                <div className="confirm-address">
                  <strong>{address.name}</strong> · {address.phone}<br />
                  {address.street}, {address.city}, {address.state} – {address.pincode}
                  <button className="link-btn" onClick={() => setStep(1)}>Edit</button>
                </div>
              </div>
              <div className="confirm-section">
                <h4>Payment</h4>
                <p>{payment} <button className="link-btn" onClick={() => setStep(2)}>Edit</button></p>
              </div>
              <div className="confirm-section">
                <h4>Items ({cart.items?.length})</h4>
                {cart.items?.map(item => item.product && (
                  <div key={item._id} className="confirm-item">
                    <img src={item.product.images?.[0]} alt={item.product.name} />
                    <div>
                      <strong>{item.product.name}</strong>
                      <span>Qty: {item.quantity} × {fmt(item.product.discountPrice > 0 ? item.product.discountPrice : item.product.price)}</span>
                    </div>
                    <span>{fmt((item.product.discountPrice > 0 ? item.product.discountPrice : item.product.price) * item.quantity)}</span>
                  </div>
                ))}
              </div>
              <div className="checkout-form__nav">
                <button className="btn-secondary" onClick={() => setStep(2)}>← Back</button>
                <button className="btn-gold" onClick={handlePlaceOrder} disabled={loading}>
                  {loading ? 'Placing Order...' : `Place Order · ${fmt(total)}`}
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Order Summary sidebar */}
        <div className="checkout-summary">
          <h3>Order Summary</h3>
          <div className="checkout-summary__items">
            {cart.items?.map(item => item.product && (
              <div key={item._id} className="checkout-summary__item">
                <span className="checkout-summary__item-name">{item.product.name}</span>
                <span>×{item.quantity}</span>
                <span>{fmt((item.product.discountPrice > 0 ? item.product.discountPrice : item.product.price) * item.quantity)}</span>
              </div>
            ))}
          </div>
          <div className="checkout-summary__rows">
            <div className="checkout-summary__row"><span>Subtotal</span><span>{fmt(cartTotal)}</span></div>
            <div className="checkout-summary__row"><span>Shipping</span><span>{shipping === 0 ? 'FREE' : fmt(shipping)}</span></div>
            <div className="checkout-summary__row"><span>GST (5%)</span><span>{fmt(tax)}</span></div>
          </div>
          <div className="checkout-summary__total"><span>Total</span><strong>{fmt(total)}</strong></div>
        </div>
      </div>
    </div>
  );
};

export default CheckoutPage;
