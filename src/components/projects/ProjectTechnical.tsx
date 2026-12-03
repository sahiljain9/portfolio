import { CheckCircle, ArrowRight } from "lucide-react";
import type { Project } from "../../data/projects";
import Reveal from "../home/Reveal";

export default function ProjectTechnical({
  project,
}: {
  project: Project;
}) {
  return (
    <>
      <Reveal>
        <section className="project-detail-section">
          <p className="projects-eyebrow">
            Engineering implementation
          </p>

          <h2>Project scope and progress.</h2>

          <div className="project-feature-grid">
            {project.features.map((feature) => (
              <div
                key={feature}
                className="project-feature"
              >
                <CheckCircle size={21} />
                <span>{feature}</span>
              </div>
            ))}
          </div>
        </section>
      </Reveal>

      <Reveal>
        <section className="project-detail-section">
          <p className="projects-eyebrow">
            Technology stack
          </p>

          <h2>Tools and technologies.</h2>

          <div className="project-tech-grid">
            {project.technologies.map((technology) => (
              <div
                key={technology}
                className="project-tech-card"
              >
                {technology}
              </div>
            ))}
          </div>
        </section>
      </Reveal>

      <Reveal>
        <section className="project-detail-section">
          <p className="projects-eyebrow">
            Future development
          </p>

          <h2>What comes next.</h2>

          <div className="project-feature-grid">
            {project.improvements.map((improvement) => (
              <div
                key={improvement}
                className="project-feature"
              >
                <ArrowRight size={20} />
                <span>{improvement}</span>
              </div>
            ))}
          </div>
        </section>
      </Reveal>
    </>
  );
}
