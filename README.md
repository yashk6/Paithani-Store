# 🪡 Paithani Heritage Silks — MERN E-Commerce

A full-featured e-commerce website for authentic handwoven Paithani sarees from Nashik and Yeola, Maharashtra.

---

## 🏗️ Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React 18, React Router v6, Context API, CSS Modules |
| Backend | Node.js, Express.js |
| Database | MongoDB + Mongoose ODM |
| Auth | JWT (JSON Web Tokens) + bcryptjs |
| HTTP Client | Axios |
| Notifications | React Hot Toast |

---

## 📂 Project Structure

```
paithani-store/
├── client/                  # React Frontend
│   └── src/
│       ├── api.js           # Axios API calls
│       ├── App.js           # Routes & Providers
│       ├── context/         # AuthContext, CartContext
│       ├── components/      # Navbar, Footer, ProductCard, etc.
│       ├── pages/           # All page components
│       │   ├── HomePage.js
│       │   ├── ProductsPage.js
│       │   ├── ProductDetailPage.js
│       │   ├── CartPage.js
│       │   ├── CheckoutPage.js
│       │   ├── LoginPage.js
│       │   ├── RegisterPage.js
│       │   ├── ProfilePage.js
│       │   ├── OrdersPage.js
│       │   ├── OrderDetailPage.js
│       │   ├── WishlistPage.js
│       │   └── admin/
│       │       ├── AdminDashboard.js
│       │       ├── AdminProducts.js
│       │       └── AdminOrders.js
│       └── styles/
│           └── global.css
│
├── server/                  # Express Backend
│   ├── index.js             # App entry point
│   ├── seed.js              # Database seeder
│   ├── models/
│   │   ├── User.js
│   │   ├── Product.js
│   │   ├── Order.js
│   │   └── Cart.js
│   ├── routes/
│   │   ├── auth.js
│   │   ├── products.js
│   │   ├── cart.js
│   │   ├── orders.js
│   │   └── wishlist.js
│   └── middleware/
│       └── auth.js          # JWT protect & adminOnly
│
└── package.json             # Root scripts (concurrently)
```

---

## 🚀 Quick Setup

### Prerequisites
- Node.js v18+
- MongoDB (local or MongoDB Atlas)
- npm

### 1. Clone & Install

```bash
# Install all dependencies (root + server + client)
npm run install-all
```

### 2. Configure Environment

```bash
cd server
cp .env.example .env
```

Edit `server/.env`:
```
PORT=5000
MONGO_URI=mongodb://localhost:27017/paithani-store
JWT_SECRET=your_super_secret_key_change_this
JWT_EXPIRE=7d
CLIENT_URL=http://localhost:3000
```

### 3. Seed the Database

```bash
npm run seed
```

This creates:
- **8 sample Paithani products** across all categories
- **Admin account**: `admin@paithani.com` / `admin123`

### 4. Run in Development

```bash
npm run dev
```

- Frontend: http://localhost:3000
- Backend API: http://localhost:5000

---

## ✨ Features

### Customer Features
- 🏠 **Landing Page** — Hero banner, categories, featured products, testimonials
- 🔍 **Product Browsing** — Filter by category, color, zari type, price range; sort options
- 🛍️ **Product Detail** — Multi-image gallery, specifications, reviews, related products
- 🛒 **Cart** — Add/update/remove items, live price calculation, free shipping threshold
- 💳 **Checkout** — 3-step checkout (Address → Payment → Confirm), 4 payment methods
- 📦 **Orders** — View order history, live status tracking, order details
- ❤️ **Wishlist** — Save favourite sarees
- 👤 **Profile** — Edit name, phone, change password
- 🔐 **Auth** — JWT-based register/login, protected routes

### Admin Features
- 📊 **Dashboard** — Revenue, orders, low stock alerts
- 🪡 **Product Management** — Full CRUD, manage featured/new/bestseller flags
- 📋 **Order Management** — Update order status, add tracking numbers, filter by status

### Product Categories
- Yeola Paithani
- Nashik Paithani
- Bridal Collection
- Pure Silk Paithani
- Festival Paithani
- Cotton Paithani

---

## 📡 API Endpoints

| Method | Endpoint | Access |
|---|---|---|
| POST | `/api/auth/register` | Public |
| POST | `/api/auth/login` | Public |
| GET | `/api/auth/me` | Auth |
| PUT | `/api/auth/profile` | Auth |
| GET | `/api/products` | Public |
| GET | `/api/products/featured` | Public |
| GET | `/api/products/:id` | Public |
| POST | `/api/products` | Admin |
| PUT | `/api/products/:id` | Admin |
| DELETE | `/api/products/:id` | Admin |
| POST | `/api/products/:id/reviews` | Auth |
| GET | `/api/cart` | Auth |
| POST | `/api/cart/add` | Auth |
| PUT | `/api/cart/update` | Auth |
| DELETE | `/api/cart/remove/:id` | Auth |
| POST | `/api/orders` | Auth |
| GET | `/api/orders/my` | Auth |
| GET | `/api/orders` | Admin |
| PUT | `/api/orders/:id/status` | Admin |
| GET | `/api/wishlist` | Auth |
| POST | `/api/wishlist/toggle` | Auth |

---

## 🎨 Design System

- **Fonts**: Cinzel (headings), Cormorant Garamond (display), EB Garamond (body)
- **Colors**: Deep Maroon, Rich Crimson, Heritage Gold, Ivory, Peacock Teal
- **Aesthetic**: Luxury heritage — inspired by Paithani silk's royal legacy

---

## 🌐 Deployment

### Frontend (Vercel / Netlify)
```bash
cd client && npm run build
# Deploy the /build folder
# Set REACT_APP_API_URL=https://your-api.com/api
```

### Backend (Render / Railway / Heroku)
```bash
# Set environment variables on your host:
# MONGO_URI, JWT_SECRET, CLIENT_URL, PORT
npm start
```

### MongoDB Atlas
Replace `MONGO_URI` in `.env` with your Atlas connection string.

---

Made with ❤️ for the Paithani artisans of Nashik & Yeola, Maharashtra.
