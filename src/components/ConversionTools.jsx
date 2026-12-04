import {
  FileText,
  FileSpreadsheet,
  Presentation,
  Image,
  ArrowRight
} from 'lucide-react';

import '../styles/components.css';

const tools = [
  {
    title: 'Word to PDF',
    description: 'Convert Word documents into PDF files.',
    icon: FileText,
    formats: 'DOC, DOCX',
    color: 'blue'
  },
  {
    title: 'Excel to PDF',
    description: 'Save your spreadsheets as PDF documents.',
    icon: FileSpreadsheet,
    formats: 'XLS, XLSX, CSV',
    color: 'green'
  },
  {
    title: 'PowerPoint to PDF',
    description: 'Turn your presentations into PDF files.',
    icon: Presentation,
    formats: 'PPT, PPTX',
    color: 'orange'
  },
  {
    title: 'Image to PDF',
    description: 'Convert your images into PDF documents.',
    icon: Image,
    formats: 'JPG, PNG, WEBP',
    color: 'purple'
  },
  {
    title: 'Other files to PDF',
    description: 'Convert text and other supported formats.',
    icon: FileText,
    formats: 'TXT, RTF, ODT',
    color: 'red'
  }
];

function ConversionTools() {
  return (
    <section className="tools-section" id="tools">
      <div className="container">

        <div className="tools-heading">
          <span className="section-label">OUR TOOLS</span>

          <h2 className="section-title">
            Everything you need to <span>convert to PDF</span>
          </h2>

          <p className="section-subtitle">
            Choose a file type and turn your documents into PDF
            format quickly and easily.
          </p>
        </div>

        <div className="tools-grid">
          {tools.map((tool, index) => {
            const Icon = tool.icon;

            return (
              <a
                href="#upload"
                className="tool-card"
                key={index}
              >
                <div className={`tool-icon ${tool.color}`}>
                  <Icon size={25} />
                </div>

                <h3>{tool.title}</h3>

                <p>{tool.description}</p>

                <div className="tool-card-footer">
                  <span>{tool.formats}</span>
                  <ArrowRight size={18} />
                </div>
              </a>
            );
          })}
        </div>

      </div>
    </section>
  );
}

export default ConversionTools;