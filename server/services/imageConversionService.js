const PDFDocument = require('pdfkit');
const sharp = require('sharp');
const fs = require('fs');

async function convertImageToPdf(inputPath, outputPath) {
  const metadata = await sharp(inputPath).metadata();

  const imageBuffer = await sharp(inputPath)
    .rotate()
    .jpeg({ quality: 90 })
    .toBuffer();

  return new Promise((resolve, reject) => {
    const pdf = new PDFDocument({
      size: [metadata.width, metadata.height],
      margin: 0
    });

    const stream = fs.createWriteStream(outputPath);

    pdf.pipe(stream);

    pdf.image(imageBuffer, 0, 0, {
      width: metadata.width,
      height: metadata.height
    });

    pdf.end();

    stream.on('finish', resolve);
    stream.on('error', reject);
    pdf.on('error', reject);
  });
}

module.exports = { convertImageToPdf };