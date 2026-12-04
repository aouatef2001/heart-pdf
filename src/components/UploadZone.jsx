import { useRef, useState } from 'react';
import {
  UploadCloud,
  FileText,
  X,
  CheckCircle2
} from 'lucide-react';

import '../styles/upload.css';

const SUPPORTED_FORMATS = [
  'doc', 'docx', 'xls', 'xlsx', 'ppt', 'pptx',
  'jpg', 'jpeg', 'png', 'webp', 'bmp', 'tiff',
  'txt', 'rtf', 'odt', 'ods', 'odp', 'csv',
  'html', 'svg'
];

const MAX_FILE_SIZE = 25 * 1024 * 1024;

function UploadZone({ onFileSelect }) {
  const fileInputRef = useRef(null);

  const [selectedFile, setSelectedFile] = useState(null);
  const [error, setError] = useState('');
  const [isDragging, setIsDragging] = useState(false);

  // Validate and select file
  const handleFile = (file) => {
    if (!file) return;

    setError('');

    const extension = file.name.split('.').pop().toLowerCase();

    if (!SUPPORTED_FORMATS.includes(extension)) {
      setError('This file format is not supported.');
      return;
    }

    if (file.size > MAX_FILE_SIZE) {
      setError('File size must be less than 25 MB.');
      return;
    }

    if (file.size === 0) {
      setError('This file is empty.');
      return;
    }

    setSelectedFile(file);

    if (onFileSelect) {
      onFileSelect(file);
    }
  };

  // Browse files
  const handleBrowse = (event) => {
    const file = event.target.files[0];
    handleFile(file);

    // Allow selecting the same file again
    event.target.value = '';
  };

  // Drag and drop
  const handleDragOver = (event) => {
    event.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (event) => {
    event.preventDefault();

    if (!event.currentTarget.contains(event.relatedTarget)) {
      setIsDragging(false);
    }
  };

  const handleDrop = (event) => {
    event.preventDefault();
    setIsDragging(false);

    const file = event.dataTransfer.files[0];
    handleFile(file);
  };

  // Remove selected file
  const removeFile = () => {
    setSelectedFile(null);
    setError('');

    if (onFileSelect) {
      onFileSelect(null);
    }
  };

  // Format file size
  const formatFileSize = (bytes) => {
    if (bytes < 1024) return `${bytes} B`;

    if (bytes < 1024 * 1024) {
      return `${(bytes / 1024).toFixed(1)} KB`;
    }

    return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
  };

  return (
    <section className="upload-section" id="upload">

      <div
        className={`upload-box ${isDragging ? 'dragging' : ''} ${
          selectedFile ? 'has-file' : ''
        }`}

        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
      >

        {!selectedFile ? (

          /* EMPTY STATE */

          <div className="upload-empty">

            <UploadCloud className="upload-main-icon" size={48} />

            <h3>Drag and drop your file here</h3>

            <span className="upload-or">or</span>

            <button
              className="browse-btn"
              onClick={() => fileInputRef.current.click()}
              type="button"
            >
              <UploadCloud size={17} />
              Choose File
            </button>

            <p className="supported-formats">
              Supports DOC, DOCX, XLS, XLSX, PPT, PPTX,
              JPG, PNG, WEBP, TXT and more.
            </p>

          </div>

        ) : (

          /* SELECTED FILE STATE */

          <div className="upload-file-selected">

            <div className="selected-file-icon">
              <FileText size={30} />
            </div>

            <div className="selected-file-info">

              <div className="selected-file-heading">
                <h3>{selectedFile.name}</h3>
                <CheckCircle2 size={18} />
              </div>

              <p>{formatFileSize(selectedFile.size)} · Ready to convert</p>

            </div>

            <button
              className="remove-file-btn"
              onClick={removeFile}
              type="button"
              aria-label="Remove file"
            >
              <X size={20} />
            </button>

          </div>

        )}

        <input
          ref={fileInputRef}
          type="file"
          className="file-input"
          accept={SUPPORTED_FORMATS.map(format => `.${format}`).join(',')}
          onChange={handleBrowse}
        />

      </div>

      {error && (
        <div className="upload-error">
          <X size={16} />
          {error}
        </div>
      )}

      {selectedFile && (
        <button
          className="change-file-btn"
          onClick={() => fileInputRef.current.click()}
          type="button"
        >
          Choose another file
        </button>
      )}

    </section>
  );
}

export default UploadZone;