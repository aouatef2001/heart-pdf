import {
  Upload,
  Settings2,
  Download,
  ArrowRight
} from 'lucide-react';

import '../styles/components.css';

const steps = [
  {
    number: '01',
    title: 'Upload your file',
    description:
      'Choose a document, image or presentation from your device.',
    icon: Upload
  },
  {
    number: '02',
    title: 'Convert to PDF',
    description:
      'Our conversion tool processes your file and prepares your PDF.',
    icon: Settings2
  },
  {
    number: '03',
    title: 'Download your PDF',
    description:
      'Your converted document is ready. Download it in seconds.',
    icon: Download
  }
];

function HowItWorks() {
  return (
    <section className="how-section" id="about">
      <div className="container">

        <div className="how-heading">
          <span className="section-label">HOW IT WORKS</span>

          <h2 className="section-title">
            Convert files in <span>3 easy steps</span>
          </h2>

          <p className="section-subtitle">
            No complicated software. No unnecessary steps.
            Just upload, convert and download.
          </p>
        </div>

        <div className="steps-grid">
          {steps.map((step, index) => {
            const Icon = step.icon;

            return (
              <div className="step-card" key={step.number}>

                <div className="step-top">
                  <span className="step-number">
                    {step.number}
                  </span>

                  <div className="step-icon">
                    <Icon size={25} />
                  </div>
                </div>

                <h3>{step.title}</h3>

                <p>{step.description}</p>

                {index !== 2 && (
                  <div className="step-arrow">
                    <ArrowRight size={20} />
                  </div>
                )}

              </div>
            );
          })}
        </div>

        <div className="how-cta">
          <a href='upload'>Ready to convert your first file?</a>

        </div>

      </div>
    </section>
  );
}

export default HowItWorks;