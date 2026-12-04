const express = require('express');
const cors = require('cors');
require('dotenv').config();

const healthRoutes = require('./routes/healthRoutes');
const conversionRoutes = require('./routes/conversionRoutes');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors({
  origin: 'http://localhost:5173'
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

app.listen(PORT, () => {
  console.log(`❤️PDF server running on port ${PORT}`);
});