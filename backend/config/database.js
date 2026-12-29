const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGO_URI);
    console.log(`MongoDB connected: ${conn.connection.host}`);
  } catch (error) {
    console.error(`MongoDB connection error: ${error.message}`);
    // Keep the server running so the API health check still works;
    // DB-dependent routes will fail until the connection is restored.
  }
};

module.exports = connectDB;
