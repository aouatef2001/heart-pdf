import { useState } from 'react';
import {
  LoaderCircle,
  CheckCircle2,
  AlertCircle
} from 'lucide-react';

import Navbar from './components/Navbar';
import Hero from './components/Hero';
import UploadZone from './components/UploadZone';
import ConversionTools from './components/ConversionTools';
import HowItWorks from './components/HowItWorks';
import FAQ from './components/FAQ';
import Footer from './components/Footer';

import { convertFile } from './services/api';

function App() {
  const [darkMode, setDarkMode] = useState(false);
  const [selectedFile, setSelectedFile] = useState(null);
  const [isConverting, setIsConverting] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const toggleTheme = () => {
    setDarkMode(!darkMode);
  };

  const handleConvert = async () => {
    if (!selectedFile) {
      setError('Please select a file first.');
      return;
    }

    setIsConverting(true);
    setError('');
    setSuccess('');

    try {
      const pdfBlob = await convertFile(selectedFile);

      const downloadUrl = URL.createObjectURL(pdfBlob);
      const link = document.createElement('a');

      link.href = downloadUrl;
      link.download = 'converted.pdf';

      document.body.appendChild(link);
      link.click();
      link.remove();

      setTimeout(() => {
        URL.revokeObjectURL(downloadUrl);
      }, 1000);

      setSuccess('Your PDF has been downloaded successfully!');

    } catch (err) {
      setError(err.message || 'Something went wrong.');

    } finally {
      setIsConverting(false);
    }
  };

  return (
    <div className={`app ${darkMode ? 'dark-mode' : ''}`}>
      <Navbar
        darkMode={darkMode}
        onToggleTheme={toggleTheme}
      />

      <main>
        <Hero />

        <UploadZone
          onFileSelect={(file) => {
            setSelectedFile(file);
            setError('');
            setSuccess('');
          }}
        />

        {selectedFile && (
          <div className="convert-action">
            <button
              className="btn btn-primary convert-button"
              onClick={handleConvert}
              disabled={isConverting}
              type="button"
            >
              {isConverting ? (
                <>
                  <LoaderCircle
                    className="loading-spinner"
                    size={19}
                  />
                  Converting...
                </>
              ) : (
                'Convert to PDF'
              )}
            </button>
          </div>
        )}

        {error && (
          <div
            className="conversion-message error-message"
            role="alert"
          >
            <AlertCircle size={19} />
            <span>{error}</span>
          </div>
        )}

        {success && (
          <div
            className="conversion-message success-message"
            role="status"
          >
            <CheckCircle2 size={19} />
            <span>{success}</span>
          </div>
        )}

        <ConversionTools />
        <HowItWorks />
        <FAQ />
      </main>

      <Footer />
    </div>
  );
}

export default App;