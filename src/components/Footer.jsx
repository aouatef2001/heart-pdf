import {
  Heart,
  ArrowUp,
  FileText
} from 'lucide-react';

import '../styles/components.css';

const CURRENT_YEAR = new Date().getFullYear();

function Footer() {
  return (
    <footer className="footer">
      <div className="container">

        <div className="footer-main">

          {/* Brand */}
          <div className="footer-brand">
            <a href="#home" className="footer-logo">
              <Heart size={23} fill="currentColor" />
              <span>PDF</span>
            </a>

            <p>
              A simple way to convert your documents,
              images and presentations into PDF files.
            </p>

            <div className="footer-trust">
              <FileText size={16} />
              <span>Simple. Fast. Convenient.</span>
            </div>
          </div>

          {/* Navigation */}
          <div className="footer-column">
            <h4>Explore</h4>
            <a href="#home">Home</a>
            <a href="#tools">All Tools</a>
            <a href="#about">How It Works</a>
            <a href="#faq">FAQ</a>
          </div>

          {/* Tools */}
          <div className="footer-column">
            <h4>PDF Tools</h4>
            <a href="#upload">Word to PDF</a>
            <a href="#upload">Excel to PDF</a>
            <a href="#upload">PowerPoint to PDF</a>
            <a href="#upload">Image to PDF</a>
          </div>

          {/* Information */}
          <div className="footer-column">
            <h4>Information</h4>
            <a href="#about">About Us</a>
            <a href="#faq">Help Center</a>
            <a href="#faq">Privacy & Security</a>
            <a href="#faq">Contact</a>
          </div>

        </div>

        <div className="footer-bottom">
          <p>
            © {CURRENT_YEAR} ❤️PDF. All rights reserved.
          </p>

          <a href="#home" className="back-to-top">
            Back to top
            <ArrowUp size={16} />
          </a>
        </div>

      </div>
    </footer>
  );
}

export default Footer;