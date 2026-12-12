// COMP229 Assignment 3 - VPS Marketplace
// Express web server entry point
const express = require('express');
const cors = require('cors');
const path = require('path');
const connectDB = require('./config/db');

const app = express();
const PORT = process.env.PORT || 3000;

// MongoDB database configuration / connection
connectDB();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// View engine (EJS)
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Static assets
app.use(express.static(path.join(__dirname, 'public')));

// Routes
app.use('/api/products', require('./routes/productRoutes'));
app.use('/api/categories', require('./routes/categoryRoutes'));

// Home page - shows the Express server is running
app.get('/', (req, res) => {
  res.send(
    '<h1>CloudNova VPS Marketplace</h1>' +
    '<p>COMP229 Assignment 3 - Node.js, Express REST APIs &amp; MongoDB</p>' +
    '<p>The Express web server is running successfully on port ' + PORT + '.</p>' +
    '<ul>' +
    '<li><a href="/products">View All Products (EJS page)</a></li>' +
    '<li><a href="/api/products">GET /api/products (JSON)</a></li>' +
    '<li><a href="/api/categories">GET /api/categories (JSON)</a></li>' +
    '</ul>'
  );
});

// EJS page: Get All Products (Assignment requirement 4a)
app.get('/products', async (req, res) => {
  try {
    const Product = require('./models/product');
    const products = await Product.find();
    res.render('products', { products });
  } catch (err) {
    res.status(500).send('Server error: ' + err.message);
  }
});

// Start the server
app.listen(PORT, () => {
  console.log('==============================================');
  console.log(' CloudNova VPS Marketplace');
  console.log(` Server running at http://localhost:${PORT}`);
  console.log('==============================================');
});

module.exports = app;
