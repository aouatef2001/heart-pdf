const multer = require('multer');

function uploadErrorHandler(err, req, res) {
  if (err instanceof multer.MulterError) {
    if (err.code === 'LIMIT_FILE_SIZE') {
      return res.status(413).json({
        success: false,
        message: 'File is too large. Maximum allowed size is 25 MB.'
      });
    }

    return res.status(400).json({
      success: false,
      message: 'File upload failed. Please check your upload.'
    });
  }

  if (err.message === 'Unsupported file format.') {
    return res.status(400).json({
      success: false,
      message: 'This file format is not supported.'
    });
  }

  console.error('Upload error:', err);

  return res.status(500).json({
    success: false,
    message: 'An unexpected server error occurred.'
  });
}

module.exports = uploadErrorHandler;