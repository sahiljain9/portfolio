import { ArrowDown, Layers } from "lucide-react";
import Reveal from "../home/Reveal";

interface ProjectArchitectureProps {
  steps: string[];
}

export default function ProjectArchitecture({
  steps,
}: ProjectArchitectureProps) {
  return (
    <Reveal>
      <section className="project-detail-section">
        <p className="projects-eyebrow">
          System design
        </p>

        <h2>Architecture overview.</h2>

        <p className="project-section-description">
          High-level representation of the project workflow.
        </p>

        <div className="project-architecture">
          {steps.map((step, index) => (
            <div
              key={step}
              className="architecture-step-wrapper"
            >
              <div className="architecture-step">
                <div className="architecture-icon">
                  <Layers size={23} strokeWidth={1.4} />
                </div>

                <div>
                  <small>
                    LAYER {String(index + 1).padStart(2, "0")}
                  </small>

                  <h3>{step}</h3>
                </div>
              </div>

              {index < steps.length - 1 && (
                <ArrowDown
                  size={23}
                  className="architecture-arrow"
                />
              )}
            </div>
          ))}
        </div>
      </section>
    </Reveal>
  );
}
