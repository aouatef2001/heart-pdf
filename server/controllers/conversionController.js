const fs = require('fs');
const path = require('path');
const os = require('os');
const { promisify } = require('util');
const { execFile } = require('child_process');

const {
  validateUploadedFile
} = require('../services/fileValidationService');

const {
  convertImageToPdf
} = require('../services/imageConversionService');

const execFileAsync = promisify(execFile);

const imageExtensions = [
  '.jpg', '.jpeg',
  '.png', '.webp',
  '.bmp', '.tiff', '.tif'
];

exports.convertFile = async (req, res) => {
  let tempDir;
  let inputPath;

  try {
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: 'Please upload a file.'
      });
    }

    inputPath = req.file.path;

    // Validate the actual file content.
    await validateUploadedFile(
      inputPath,
      req.file.originalname
    );

    tempDir = await fs.promises.mkdtemp(
      path.join(os.tmpdir(), 'heart-pdf-')
    );

    const extension = path.extname(
      req.file.originalname
    ).toLowerCase();

    const outputPath = path.join(
      tempDir,
      'converted.pdf'
    );

    // IMAGE CONVERSION
    if (imageExtensions.includes(extension)) {
      await convertImageToPdf(inputPath, outputPath);
    }

    // DOCUMENT CONVERSION
    else {
      const tempInput = path.join(
        tempDir,
        `input${extension}`
      );

      await fs.promises.copyFile(inputPath, tempInput);

      const profileDir = path.join(tempDir, 'lo-profile');

      await execFileAsync('libreoffice', [
        '--headless',
        `-env:UserInstallation=file://${profileDir}`,
        '--convert-to',
        'pdf',
        '--outdir',
        tempDir,
        tempInput
      ], {
        timeout: 60000
      });

      const libreOfficeOutput = path.join(
        tempDir,
        'input.pdf'
      );

      if (!fs.existsSync(libreOfficeOutput)) {
        throw new Error('Document conversion failed.');
      }

      await fs.promises.rename(
        libreOfficeOutput,
        outputPath
      );
    }

    if (!fs.existsSync(outputPath)) {
      throw new Error('PDF file was not generated.');
    }

    // Save the paths before setting the original variables to null.
const cleanupTempDir = tempDir;
const cleanupInputPath = inputPath;

res.download(outputPath, 'converted.pdf', async (error) => {
  if (error) {
    console.error('Download error:', error);
  }

  try {
    await fs.promises.rm(cleanupTempDir, {
      recursive: true,
      force: true
    });

    await fs.promises.rm(cleanupInputPath, {
      force: true
    });
  } catch (cleanupError) {
    console.error('Cleanup error:', cleanupError);
  }
});

// Download callback now owns cleanup.
tempDir = null;
inputPath = null;
} catch (error) {
    console.error('Conversion error:', error);

    if (inputPath) {
      await fs.promises.rm(inputPath, { force: true });
    }

    if (tempDir) {
      await fs.promises.rm(tempDir, {
        recursive: true,
        force: true
      });
    }

    if (!res.headersSent) {
      const isValidationError = error.message.includes('uploaded') ||
        error.message.includes('Unsupported');

      res.status(isValidationError ? 400 : 500).json({
        success: false,
        message: isValidationError
          ? error.message
          : 'Unable to convert this file to PDF.'
      });
    }
  }
};