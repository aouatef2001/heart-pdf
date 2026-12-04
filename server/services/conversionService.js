const { execFile } = require('child_process');
const { promisify } = require('util');
const path = require('path');

const execFileAsync = promisify(execFile);

async function convertDocumentToPdf(inputPath, outputDir) {
  const profileDir = path.join(outputDir, 'lo-profile');

  const args = [
    '--headless',
    `-env:UserInstallation=file://${profileDir}`,
    '--convert-to',
    'pdf',
    '--outdir',
    outputDir,
    inputPath
  ];

  await execFileAsync('libreoffice', args, {
    timeout: 60000
  });

  const outputName = `${path.parse(inputPath).name}.pdf`;

  return path.join(outputDir, outputName);
}

module.exports = {
  convertDocumentToPdf
};