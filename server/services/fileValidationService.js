const fs = require('fs');
const path = require('path');

const imageTypes = {
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.png': 'image/png',
  '.webp': 'image/webp',
  '.bmp': 'image/bmp',
  '.tif': 'image/tiff',
  '.tiff': 'image/tiff'
};

const legacyOfficeTypes = {
  '.doc': 'application/msword',
  '.xls': 'application/vnd.ms-excel',
  '.ppt': 'application/vnd.ms-powerpoint'
};

const zipExtensions = [
  '.docx', '.xlsx', '.pptx',
  '.odt', '.ods', '.odp'
];

const textExtensions = [
  '.txt', '.csv', '.html', '.rtf'
];

async function validateUploadedFile(filePath, originalName) {
  const extension = path.extname(originalName).toLowerCase();

  const { fileTypeFromFile } = await import('file-type');
  const detected = await fileTypeFromFile(filePath);

  // Check image signatures.
  if (imageTypes[extension]) {
    if (detected?.mime !== imageTypes[extension]) {
      throw new Error('The uploaded file does not match its image extension.');
    }

    return true;
  }

  // Check older Microsoft Office formats.
  if (legacyOfficeTypes[extension]) {
    if (detected?.mime !== legacyOfficeTypes[extension]) {
      throw new Error('The uploaded document format is invalid.');
    }

    return true;
  }

  // Check ZIP-based Office and OpenDocument formats.
  if (zipExtensions.includes(extension)) {
    if (
      detected?.mime !== 'application/zip' &&
      !detected?.mime?.includes('openxml')
    ) {
      throw new Error('The uploaded document is not a valid ZIP-based file.');
    }

    return true;
  }

  // Check text-based files.
  if (textExtensions.includes(extension)) {
    const buffer = Buffer.alloc(8192);

    const fd = fs.openSync(filePath, 'r');

    let bytesRead;

    try {
      bytesRead = fs.readSync(fd, buffer, 0, buffer.length, 0);
    } finally {
      fs.closeSync(fd);
    }

    const sample = buffer.subarray(0, bytesRead);

    const hasUtf16Bom =
      sample[0] === 0xff && sample[1] === 0xfe ||
      sample[0] === 0xfe && sample[1] === 0xff;

    if (sample.includes(0) && !hasUtf16Bom) {
      throw new Error('The uploaded file does not appear to be a valid text file.');
    }

    if (
      extension === '.rtf' &&
      !sample.toString('utf8').trimStart().startsWith('{\\rtf')
    ) {
      throw new Error('The uploaded RTF file is invalid.');
    }

    return true;
  }

  throw new Error('Unsupported file format.');
}

module.exports = { validateUploadedFile };