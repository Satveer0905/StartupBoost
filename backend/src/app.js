const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();

// Explicitly allow your Next.js frontend
app.use(cors({
  origin: 'http://localhost:3000',
  credentials: true
}));

app.use(express.json());

// Routes
app.use('/api/auth', require('./routes/auth.routes'));
app.use('/api/deals', require('./routes/deal.routes'));
app.use('/api/claims', require('./routes/claim.routes'));

module.exports = app;