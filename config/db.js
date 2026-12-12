// MongoDB database configuration
// Connection string (URI) for the local MongoDB server - Marketplace database
const mongoose = require('mongoose');

const MONGO_URI = 'mongodb://127.0.0.1:27017/Marketplace';

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(MONGO_URI);
    console.log(`MongoDB Connected: ${conn.connection.host} - database "${conn.connection.name}"`);
  } catch (err) {
    console.error(`MongoDB connection error: ${err.message}`);
    process.exit(1);
  }
};

module.exports = connectDB;
