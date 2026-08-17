const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const connectDB = require('./config/db');
const noteRoutes = require('./routes/noteRoutes');
const errorHandler = require('./middleware/errorHandler');

dotenv.config();
connectDB();

const app = express();

// Middleware
app.use(cors({
  origin: true, // Automatically reflects the request origin (perfect for Vercel preview & production URLs)
  credentials: true
}));

app.use(express.json());

// Health check (useful for Render/Railway uptime pings)
app.get('/api/health', (req, res) => {
  res.status(200).json({ status: 'ok', service: 'quicknotes-api' });
});

// Routes
app.use('/api/notes', noteRoutes);

// 404 handler
app.use((req, res) => {
  res.status(404).json({ success: false, message: 'Route not found' });
});

// Error handler (must be last)
app.use(errorHandler);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`QuickNotes API running on port ${PORT}`);
});
