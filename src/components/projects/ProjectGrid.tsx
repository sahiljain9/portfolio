import type { Project } from "../../data/projects";
import ProjectCard from "./ProjectCard";
import Reveal from "../home/Reveal";

interface ProjectGridProps {
  projects: Project[];
}

export default function ProjectGrid({
  projects,
}: ProjectGridProps) {
  if (projects.length === 0) {
    return (
      <div className="projects-empty">
        <h2>No matching projects.</h2>
        <p>Try a different search or category.</p>
      </div>
    );
  }

  return (
    <div className="projects-grid">
      {projects.map((project, index) => (
        <Reveal
          key={project.id}
          delay={Math.min(index * 0.06, 0.25)}
        >
          <ProjectCard project={project} />
        </Reveal>
      ))}
    </div>
  );
}
