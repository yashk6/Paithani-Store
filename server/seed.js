const mongoose = require('mongoose');
const dotenv = require('dotenv');
dotenv.config();

const Product = require('./models/Product');
const User = require('./models/User');

const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/paithani-store';

const products = [
  {
    name: 'Royal Crimson Yeola Paithani Saree',
    description: 'An exquisite handwoven Paithani saree from Yeola with a stunning crimson base adorned with intricate peacock and lotus motifs in pure gold zari. Each saree takes over 4 months to complete by master weavers. The rich pallu features the iconic Paithani design passed down through generations.',
    price: 45000,
    discountPrice: 38000,
    images: [
      'https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=800',
      'https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?w=800',
    ],
    category: 'Yeola Paithani',
    color: 'Crimson Red',
    borderDesign: 'Peacock Motif',
    palluDesign: 'Lotus & Peacock',
    zariType: 'Pure Gold Zari',
    fabric: 'Pure Silk',
    length: 6.5,
    weight: 950,
    stock: 5,
    isFeatured: true,
    isBestseller: true,
    rating: 4.8,
    numReviews: 24,
    tags: ['wedding', 'bridal', 'premium', 'yeola', 'peacock'],
  },
  {
    name: 'Midnight Blue Paithani with Silver Zari',
    description: 'A timeless midnight blue Paithani saree featuring traditional silver zari work. Perfect for festivals and special occasions, this saree showcases the legacy of Nashik weavers with its intricate border work and magnificent pallu design.',
    price: 28000,
    discountPrice: 24500,
    images: [
      'https://images.unsplash.com/photo-1622015663319-e97e697503ee?w=800',
      'https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=800',
    ],
    category: 'Nashik Paithani',
    color: 'Midnight Blue',
    borderDesign: 'Floral Vine',
    palluDesign: 'Traditional Peacock',
    zariType: 'Silver Zari',
    fabric: 'Pure Silk',
    length: 6.5,
    weight: 850,
    stock: 8,
    isFeatured: true,
    isNew: true,
    rating: 4.6,
    numReviews: 18,
    tags: ['festival', 'silver zari', 'nashik', 'blue'],
  },
  {
    name: 'Emerald Green Bridal Paithani',
    description: 'A magnificent bridal Paithani in lush emerald green with heavy gold zari work throughout. This opulent saree is perfect for wedding ceremonies, featuring dense peacock motifs and a grand pallu that cascades beautifully. A true heirloom piece.',
    price: 75000,
    discountPrice: 0,
    images: [
      'https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?w=800',
    ],
    category: 'Bridal',
    color: 'Emerald Green',
    borderDesign: 'Heavy Peacock & Parrot',
    palluDesign: 'Grand Wedding Pallu',
    zariType: 'Pure Gold Zari',
    fabric: 'Pure Silk',
    length: 6.5,
    weight: 1200,
    stock: 3,
    isFeatured: true,
    rating: 5.0,
    numReviews: 12,
    tags: ['bridal', 'wedding', 'green', 'heavy work', 'premium'],
  },
  {
    name: 'Saffron Festival Paithani',
    description: 'Celebrate every festival in this vibrant saffron Paithani with antique zari border. The warm saffron hue is complemented by traditional geometric patterns on the border and a cascading pallu of parrot motifs, making it ideal for Diwali and Gudi Padwa.',
    price: 18500,
    discountPrice: 15999,
    images: [
      'https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=800',
    ],
    category: 'Festival',
    color: 'Saffron Orange',
    borderDesign: 'Geometric Pattern',
    palluDesign: 'Parrot Motif',
    zariType: 'Antique Zari',
    fabric: 'Pure Silk',
    length: 6.5,
    weight: 780,
    stock: 12,
    isBestseller: true,
    isNew: true,
    rating: 4.5,
    numReviews: 31,
    tags: ['festival', 'diwali', 'saffron', 'orange', 'antique zari'],
  },
  {
    name: 'Classic Purple Pure Silk Paithani',
    description: 'A regal purple Paithani saree woven with pure mulberry silk and adorned with delicate gold zari motifs. The subtle yet sophisticated design makes this perfect for office parties, sangeet ceremonies, and semi-formal occasions.',
    price: 32000,
    discountPrice: 27500,
    images: [
      'https://images.unsplash.com/photo-1622015663319-e97e697503ee?w=800',
    ],
    category: 'Pure Silk',
    color: 'Royal Purple',
    borderDesign: 'Coin & Leaf Border',
    palluDesign: 'Traditional Peacock Pair',
    zariType: 'Pure Gold Zari',
    fabric: 'Pure Silk',
    length: 6.5,
    weight: 880,
    stock: 7,
    isFeatured: true,
    rating: 4.7,
    numReviews: 22,
    tags: ['purple', 'silk', 'office', 'sangeet', 'formal'],
  },
  {
    name: 'Cotton Paithani in Lotus Pink',
    description: 'A lightweight cotton Paithani perfect for everyday elegance. Featuring the traditional Paithani border and pallu designs in synthetic zari on a beautiful lotus pink base. Comfortable for daily wear while maintaining the cultural heritage of Paithani weaving.',
    price: 4500,
    discountPrice: 3800,
    images: [
      'https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?w=800',
    ],
    category: 'Cotton Paithani',
    color: 'Lotus Pink',
    borderDesign: 'Simple Floral',
    palluDesign: 'Mini Peacock',
    zariType: 'Synthetic Zari',
    fabric: 'Cotton',
    length: 6.5,
    weight: 450,
    stock: 25,
    isBestseller: true,
    isNew: true,
    rating: 4.3,
    numReviews: 45,
    tags: ['cotton', 'daily wear', 'affordable', 'pink', 'lightweight'],
  },
  {
    name: 'Turquoise Paithani with Peacock Border',
    description: 'A striking turquoise Paithani with an elaborate peacock border in gold zari. This vibrant saree is handcrafted by skilled weavers in Yeola and features the iconic Paithani tapestry weave technique that creates the shimmering peacock feather effect.',
    price: 35000,
    discountPrice: 31000,
    images: [
      'https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=800',
    ],
    category: 'Yeola Paithani',
    color: 'Turquoise',
    borderDesign: 'Full Peacock Border',
    palluDesign: 'Peacock & Lotus',
    zariType: 'Pure Gold Zari',
    fabric: 'Pure Silk',
    length: 6.5,
    weight: 920,
    stock: 6,
    isFeatured: true,
    rating: 4.9,
    numReviews: 19,
    tags: ['turquoise', 'peacock', 'yeola', 'premium', 'wedding'],
  },
  {
    name: 'Ivory Wedding Paithani',
    description: 'An ethereal ivory Paithani bridal saree with gold zari all over. The cream-white base creates a classic bridal look perfect for those who prefer understated elegance. Features dense gold work on the border and a breathtaking pallu.',
    price: 55000,
    discountPrice: 49000,
    images: [
      'https://images.unsplash.com/photo-1622015663319-e97e697503ee?w=800',
    ],
    category: 'Bridal',
    color: 'Ivory White',
    borderDesign: 'Dense Gold Work',
    palluDesign: 'Bridal Grand Pallu',
    zariType: 'Pure Gold Zari',
    fabric: 'Pure Silk',
    length: 6.5,
    weight: 1050,
    stock: 4,
    isFeatured: true,
    rating: 4.8,
    numReviews: 16,
    tags: ['bridal', 'ivory', 'white', 'wedding', 'premium', 'gold work'],
  },
];

async function seed() {
  try {
    await mongoose.connect(MONGO_URI);
    console.log('Connected to MongoDB');

    await Product.deleteMany({});
    console.log('Cleared products');

    await Product.insertMany(products);
    console.log(`Seeded ${products.length} products`);

    // Create admin user
    await User.deleteMany({ email: 'admin@paithani.com' });
    await User.create({
      name: 'Admin',
      email: 'admin@paithani.com',
      password: 'admin123',
      role: 'admin',
    });
    console.log('Admin user created: admin@paithani.com / admin123');

    process.exit(0);
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
}

seed();
