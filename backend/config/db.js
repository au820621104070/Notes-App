const mongoose = require("mongoose");

// A single place to connect to MongoDB so we don't repeat this logic
// every time we need a database connection.
const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("MongoDB connected successfully");
  } catch (error) {
    // If the database is unreachable, there's no point starting the server.
    console.error("MongoDB connection failed:", error.message);
    process.exit(1);
  }
};

module.exports = connectDB;
