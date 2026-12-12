// Seed script: creates the Marketplace database collections and sample VPS products
// Run with: npm run seed
const mongoose = require('mongoose');
const Product = require('../models/product');
const Category = require('../models/category');

const MONGO_URI = 'mongodb://127.0.0.1:27017/Marketplace';

const categories = [
  { name: 'Linux VPS' },
  { name: 'Windows VPS' },
  { name: 'Cloud VPS' }
];

const products = [
  {
    name: 'Starter VPS 1GB',
    description: '1 vCPU, 1GB RAM, 25GB NVMe SSD, 1TB bandwidth - ideal for small websites and blogs.',
    price: 4.99,
    quantity: 120,
    category: 'Linux VPS'
  },
  {
    name: 'Basic VPS 2GB',
    description: '1 vCPU, 2GB RAM, 50GB NVMe SSD, 2TB bandwidth - great for personal projects.',
    price: 8.99,
    quantity: 85,
    category: 'Linux VPS'
  },
  {
    name: 'Business VPS 4GB',
    description: '2 vCPU, 4GB RAM, 80GB NVMe SSD, 3TB bandwidth - for growing business apps.',
    price: 16.99,
    quantity: 60,
    category: 'Linux VPS'
  },
  {
    name: 'Windows VPS 4GB',
    description: '2 vCPU, 4GB RAM, 100GB SSD, Windows Server 2022 license included.',
    price: 24.99,
    quantity: 40,
    category: 'Windows VPS'
  },
  {
    name: 'Windows VPS 8GB',
    description: '4 vCPU, 8GB RAM, 160GB SSD, Windows Server 2022, RDP access, 4TB bandwidth.',
    price: 39.99,
    quantity: 30,
    category: 'Windows VPS'
  },
  {
    name: 'Cloud VPS Pro 8GB',
    description: '4 vCPU, 8GB RAM, 200GB NVMe SSD, cloud infrastructure with auto-scaling.',
    price: 34.99,
    quantity: 50,
    category: 'Cloud VPS'
  },
  {
    name: 'Cloud VPS Enterprise 16GB',
    description: '8 vCPU, 16GB RAM, 400GB NVMe SSD, dedicated resources, 99.99% SLA uptime.',
    price: 64.99,
    quantity: 20,
    category: 'Cloud VPS'
  }
];

const seed = async () => {
  try {
    await mongoose.connect(MONGO_URI);
    console.log(`Connected to ${MONGO_URI}`);

    await Product.deleteMany();
    await Category.deleteMany();
    console.log('Cleared existing product and categories collections.');

    const insertedCategories = await Category.insertMany(categories);
    const insertedProducts = await Product.insertMany(products);

    console.log(`Inserted ${insertedCategories.length} categories.`);
    console.log(`Inserted ${insertedProducts.length} products.`);
    console.log('Seeding complete.');
  } catch (err) {
    console.error('Seeding failed:', err.message);
  } finally {
    await mongoose.disconnect();
  }
};

seed();
