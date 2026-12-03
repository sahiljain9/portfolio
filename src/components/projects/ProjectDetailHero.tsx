import { Link } from "react-router-dom";
import {
  ArrowLeft,
  ArrowUpRight,
  Code2,
} from "lucide-react";

import type { Project } from "../../data/projects";
import ProjectIcon from "./ProjectIcon";
import Reveal from "../home/Reveal";

interface ProjectDetailHeroProps {
  project: Project;
}

export default function ProjectDetailHero({
  project,
}: ProjectDetailHeroProps) {
  return (
    <section className="project-detail-hero">
      <Reveal>
        <Link
          to="/projects"
          className="project-back-link"
        >
          <ArrowLeft size={17} />
          All projects
        </Link>

        <p className="projects-eyebrow">
          {project.category}
        </p>

        <h1>{project.title}</h1>

        <span className="project-detail-status">
          {project.status}
        </span>

        <p className="project-detail-intro">
          {project.description}
        </p>

        <div className="project-detail-actions">
          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="project-primary-button"
            >
              <Code2 size={18} />
              View source code
              <ArrowUpRight size={17} />
            </a>
          )}

          {project.demo && (
            <a
              href={project.demo}
              target="_blank"
              rel="noopener noreferrer"
              className="project-secondary-button"
            >
              Live demo
              <ArrowUpRight size={17} />
            </a>
          )}
        </div>
      </Reveal>

      <Reveal delay={0.15}>
        <div className="project-detail-visual">
          <div className="project-visual-ring ring-a" />
          <div className="project-visual-ring ring-b" />

          {project.image ? (
            <img
              src={import.meta.env.BASE_URL + project.image}
              alt={project.title}
            />
          ) : (
            <div className="project-detail-icon">
              <ProjectIcon name={project.icon} size={110} />
            </div>
          )}
        </div>
      </Reveal>
    </section>
  );
}
