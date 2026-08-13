require("dotenv").config();
const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");
const authRoutes = require("./routes/authRoutes");
const noteRoutes = require("./routes/noteRoutes");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Connect to the database before we start handling requests
connectDB();

// Routes
app.use("/auth", authRoutes);
app.use("/notes", noteRoutes);

// Simple health check, useful when deploying or debugging
app.get("/", (req, res) => {
  res.json({ success: true, message: "NoteNest API is up and running." });
});

// Catch requests to routes that don't exist
app.use((req, res) => {
  res.status(404).json({ success: false, message: "That route doesn't exist." });
});

// Last-resort error handler, keeps stack traces out of the response
app.use((err, req, res, next) => {
  console.error("Unhandled error:", err.stack);
  res.status(500).json({
    success: false,
    message: "Something unexpected happened on our end.",
  });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`NoteNest server listening on port ${PORT}`);
});
