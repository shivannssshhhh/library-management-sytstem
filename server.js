// ============================================================
// server.js — Main Entry Point
// ============================================================

const express = require('express');
const mongoose = require('mongoose');
const dotenv = require('dotenv');
const cors = require('cors');
const path = require('path');

// Load environment variables from .env file
dotenv.config();

const app = express();

// ─── Middleware ───────────────────────────────────────────────
app.use(cors());                    // Allow requests from frontend
app.use(express.json());            // Parse incoming JSON requests
app.use(express.static('public'));  // Serve frontend HTML files

// ─── Routes ──────────────────────────────────────────────────
const bookRoutes = require('./routes/bookRoutes');
app.use('/books', bookRoutes);

// Root route — serves the frontend
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// ─── Error Handling Middleware ────────────────────────────────
const errorHandler = require('./middleware/errorHandler');
app.use(errorHandler);

// ─── Connect to MongoDB & Start Server ───────────────────────
const PORT = process.env.PORT || 5000;

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log('✅ Connected to MongoDB successfully');
    app.listen(PORT, () => {
      console.log(`🚀 Server is running on http://localhost:${PORT}`);
    });
  })
  .catch((err) => {
    console.error('❌ MongoDB connection failed:', err.message);
    process.exit(1);
  });
