import { FileText, Sparkles, ShieldCheck } from 'lucide-react';
import '../styles/hero.css';

function Hero() {
  return (
    <section className="hero-section" id="home">
      <div className="container hero-container">

        <div className="hero-content">
          <div className="hero-badge">
            <Sparkles size={15} />
            <span>Fast · Secure · Easy</span>
          </div>

          <h1>
            Convert any file
            <br />
            to <span>PDF.</span>
          </h1>

          <p className="hero-description">
            Convert your documents, images and presentations into PDF
            files in just a few clicks. Simple, fast and free.
          </p>

          <div className="hero-actions">
            <a href="#upload" className="btn btn-primary">
              Convert your file
              <FileText size={18} />
            </a>

            <div className="hero-security">
              <ShieldCheck size={17} />
              <span>Simple and secure conversion</span>
            </div>
          </div>
        </div>

        <div className="hero-illustration">
          <div className="illustration-background"></div>

          <div className="document-card">
            <div className="document-fold"></div>

            <div className="document-header">
              <FileText size={27} />
              <span>DOCUMENT</span>
            </div>

            <div className="document-lines">
              <span></span>
              <span></span>
              <span></span>
              <span></span>
              <span></span>
            </div>

            <div className="pdf-label">PDF</div>
          </div>

          <div className="hero-decoration decoration-one"></div>
          <div className="hero-decoration decoration-two"></div>
          <div className="hero-decoration decoration-three"></div>
        </div>

      </div>
    </section>
  );
}

export default Hero;