import Reveal from "../home/Reveal";
import { projects } from "../../data/projects";

export default function ProjectsHero() {
  return (
    <section className="projects-hero">
      <Reveal>
        <p className="projects-eyebrow">
          The engineering portfolio
        </p>

        <h1>
          Ideas.
          <span> Engineered.</span>
        </h1>

        <p className="projects-hero-description">
          A collection of software engineering projects,
          artificial intelligence experiments, database
          systems and academic research.
        </p>

        <div className="projects-overview">
          <div>
            <strong>{projects.length}</strong>
            <span>Selected projects</span>
          </div>

          <div>
            <strong>
              {new Set(projects.map((p) => p.category)).size}
            </strong>
            <span>Engineering domains</span>
          </div>

          <div>
            <strong>∞</strong>
            <span>Curiosity</span>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
