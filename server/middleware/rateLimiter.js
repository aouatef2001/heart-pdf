const rateLimit = require('express-rate-limit');

const conversionLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,

  max: 10,

  message: {
    success: false,
    message: 'Too many conversion requests. Please try again later.'
  },

  standardHeaders: 'draft-8',
  legacyHeaders: false
});

module.exports = { conversionLimiter };
