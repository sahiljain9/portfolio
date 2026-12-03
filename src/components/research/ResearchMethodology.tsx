import {
  Database,
  FileText,
  Brain,
  Network,
  BarChart3,
  Monitor,
} from "lucide-react";

import { methodology } from "../../data/research";

const icons = [
  Database,
  FileText,
  Brain,
  Network,
  BarChart3,
  Monitor,
];

export default function ResearchMethodology() {
  return (
    <section className="career-section">
      <p className="career-eyebrow">
        Experimental framework
      </p>

      <h2 className="career-section-title">
        From data to intelligence.
      </h2>

      <div className="research-three-grid">
        {methodology.map((step, index) => {
          const Icon = icons[index];

          return (
            <article
              className="career-small-card"
              key={step.title}
            >
              <div className="research-step-top">
                <div className="career-icon-box">
                  <Icon size={28} strokeWidth={1.5} />
                </div>

                <span className="research-number">
                  {String(index + 1).padStart(2, "0")}
                </span>
              </div>

              <h3>{step.title}</h3>

              <p className="career-description">
                {step.description}
              </p>
            </article>
          );
        })}
      </div>
    </section>
  );
}
