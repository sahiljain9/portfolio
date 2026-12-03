import { Link } from "react-router-dom";
import {
  ArrowUpRight,
  BookOpen,
} from "lucide-react";

import { academicProjects } from "../../data/education";
import Reveal from "../home/Reveal";

export default function AcademicProjects() {
  return (
    <section className="career-section">
      <Reveal>
        <p className="career-eyebrow">
          02 — Applied learning
        </p>

        <h2 className="career-section-title">
          Beyond the classroom.
        </h2>
      </Reveal>

      <div className="career-grid">
        {academicProjects.map((project, index) => (
          <Reveal
            key={project.title}
            delay={index * 0.08}
          >
            <article className="career-small-card">
              <div className="career-icon-box">
                <BookOpen size={27} strokeWidth={1.5} />
              </div>

              <p className="career-eyebrow">
                {project.category}
              </p>

              <h3>{project.title}</h3>

              <p className="career-description">
                {project.description}
              </p>

              <div className="career-tags">
                {project.technologies.map((technology) => (
                  <span key={technology}>
                    {technology}
                  </span>
                ))}
              </div>

              {project.route && (
                <Link
                  to={project.route}
                  className="career-text-link"
                >
                  View case study
                  <ArrowUpRight size={17} />
                </Link>
              )}
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
