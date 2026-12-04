const express = require('express');
const router = express.Router();

const upload = require('../middleware/upload');

const {
  conversionLimiter
} = require('../middleware/rateLimiter');

const {
  convertFile
} = require('../controllers/conversionController');

const uploadErrorHandler = require('../middleware/uploadErrorHandler');

router.post(
  '/',
  conversionLimiter,
  (req, res, next) => {
    upload.single('file')(req, res, (error) => {
      if (error) {
        return uploadErrorHandler(error, req, res, next);
      }

      next();
    });
  },
  convertFile
);

module.exports = router;module.exports = router;
