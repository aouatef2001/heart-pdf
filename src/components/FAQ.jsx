import { useState } from 'react';
import { Plus, Minus } from 'lucide-react';
import '../styles/components.css';

const questions = [
  {
    question: 'What is ❤️PDF?',
    answer:
      '❤️PDF is an online tool that helps you convert documents, spreadsheets, presentations and images into PDF files.'
  },
  {
    question: 'Is ❤️PDF free to use?',
    answer:
      'Our goal is to make PDF conversion accessible and simple. Available features and any usage limits will be displayed on the website.'
  },
  {
    question: 'Which file formats are supported?',
    answer:
      'Supported formats include DOC, DOCX, XLS, XLSX, PPT, PPTX, JPG, PNG, WEBP, TXT and other compatible formats.'
  },
  {
    question: 'Is there a file size limit?',
    answer:
      'The current upload interface accepts files up to 25 MB. This limit may change as the conversion service develops.'
  },
  {
    question: 'Are my uploaded files secure?',
    answer:
      'Files should be processed securely and removed after conversion. We will implement these protections in the conversion backend.'
  },
  {
    question: 'Do I need to install anything?',
    answer:
      'No installation is needed. ❤️PDF is designed to work directly in your web browser.'
  }
];

function FAQ() {
  const [activeIndex, setActiveIndex] = useState(null);

  const toggleQuestion = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <section className="faq-section" id="faq">
      <div className="container">

        <div className="faq-heading">
          <span className="section-label">FAQ</span>

          <h2 className="section-title">
            Frequently asked <span>questions</span>
          </h2>

          <p className="section-subtitle">
            Everything you need to know about ❤️PDF.
          </p>
        </div>

        <div className="faq-list">
          {questions.map((item, index) => (
            <div
              className={`faq-item ${
                activeIndex === index ? 'active' : ''
              }`}
              key={index}
            >
              <button
                className="faq-question"
                onClick={() => toggleQuestion(index)}
                aria-expanded={activeIndex === index}
              >
                <span>{item.question}</span>

                {activeIndex === index ? (
                  <Minus size={20} />
                ) : (
                  <Plus size={20} />
                )}
              </button>

              <div
                className={`faq-answer ${
                  activeIndex === index ? 'open' : ''
                }`}
              >
                <p>{item.answer}</p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default FAQ;