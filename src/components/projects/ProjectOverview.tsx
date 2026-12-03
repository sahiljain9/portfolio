import type { Project } from "../../data/projects";
import Reveal from "../home/Reveal";

export default function ProjectOverview({
  project,
}: {
  project: Project;
}) {
  return (
    <section className="project-overview-grid">
      <Reveal>
        <article className="project-info-card">
          <p className="projects-eyebrow">
            01 — The challenge
          </p>

          <h2>Problem statement.</h2>
          <p>{project.problem}</p>
        </article>
      </Reveal>

      <Reveal delay={0.1}>
        <article className="project-info-card">
          <p className="projects-eyebrow">
            02 — The approach
          </p>

          <h2>Proposed solution.</h2>
          <p>{project.solution}</p>
        </article>
      </Reveal>
    </section>
  );
}
