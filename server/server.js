const express = require('express');
const cors = require('cors');
require('dotenv').config();

const healthRoutes = require('./routes/healthRoutes');
const conversionRoutes = require('./routes/conversionRoutes');

const app = express();
const PORT = process.env.PORT || 5000;

const allowedOrigins = (
  process.env.FRONTEND_URL || 'http://localhost:5173'
)
  .split(',')
  .map((origin) => origin.trim());

app.use(cors({
  origin: (origin, callback) => {
    // Allow requests without an Origin header, such as health checks.
    if (!origin || allowedOrigins.includes(origin)) {
      return callback(null, true);
    }

    return callback(new Error('Origin not allowed by CORS'));
  }
}));

app.use(express.json());

app.get('/', (req, res) => {
  res.json({
    message: 'Welcome to ❤️PDF API',
    status: 'Running'
  });
});

app.use('/api/health', healthRoutes);
app.use('/api/convert', conversionRoutes);

app.listen(PORT, '0.0.0.0', () => {
  console.log(`❤️PDF server running on port ${PORT}`);
});