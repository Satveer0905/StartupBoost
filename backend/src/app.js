const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();

// Middleware
app.use(cors({
  origin: 'http://localhost:3000',
  credentials: true
}));
app.use(express.json());

// Health Check to verify server is reachable
app.get('/health', (req, res) => res.send('Server is live'));

// Routes
app.use('/api/auth', require('./routes/auth.routes'));
app.use('/api/deals', require('./routes/deal.routes'));
app.use('/api/claims', require('./routes/claim.routes'));

// Fallback for 404s
app.use((req, res) => {
  res.status(404).json({ 
    success: false,
    message: `Route ${req.originalUrl} not found on this server` 
  });
});

module.exports = app;