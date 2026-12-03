import { Download, ArrowUpRight } from "lucide-react";
import { founder } from "../../data/founder";

import "../../styles/founder.css";

export default function ResumePDF() {
  return (
    <section className="career-section resume-pdf-section">

      <p className="career-eyebrow">
        Curriculum vitae
      </p>

      <h2 className="career-section-title">
        Professional Resume.
      </h2>

      <div className="resume-pdf-card">

        <div className="resume-pdf-header">
          <div>
            <h3>Sahil Sanjay Jain</h3>
            <p>Original Resume · PDF Document</p>
          </div>

          <div className="founder-actions">

            <a
              href={founder.resume}
              target="_blank"
              rel="noopener noreferrer"
              className="founder-secondary"
            >
              Open PDF
              <ArrowUpRight size={17} />
            </a>

            <a
              href={founder.resume}
              download
              className="founder-primary"
            >
              <Download size={18} />
              Download Resume
            </a>

          </div>
        </div>

        <iframe
          src={founder.resume}
          title="Professional resume PDF"
          className="resume-pdf-frame"
          loading="lazy"
        />

        <p className="resume-pdf-note">
          If your browser does not support embedded PDFs,
          use Open PDF or Download Resume.
        </p>

      </div>
    </section>
  );
}
