import LiveProjectLink from "./LiveProjectLink";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";

import type { Project } from "../../data/projects";
import ProjectIcon from "./ProjectIcon";

interface ProjectCardProps {
  project: Project;
}

export default function ProjectCard({
  project,
}: ProjectCardProps) {
  return (
    <article className="project-card">
      <Link
        to={"/projects/" + project.id}
        className="project-card-visual"
        aria-label={"View " + project.title}
      >
        <div className="project-visual-ring ring-a" />
        <div className="project-visual-ring ring-b" />

        {project.image ? (
          <img
            src={import.meta.env.BASE_URL + project.image}
            alt={project.title}
            loading="lazy"
          />
        ) : (
          <div className="project-card-icon">
            <ProjectIcon name={project.icon} />
          </div>
        )}

        <span className="project-card-status">
          {project.status}
        </span>
      </Link>

      <div className="project-card-content">
        <p className="projects-eyebrow">
          {project.category}
        </p>

        <h2>{project.title}</h2>

        <p className="project-card-description">
          {project.description}
        </p>

        <div className="project-tags">
          {project.technologies.slice(0, 4).map((tech) => (
            <span key={tech}>{tech}</span>
          ))}

          {project.technologies.length > 4 && (
            <span>
              +{project.technologies.length - 4}
            </span>
          )}
        </div>

        <div className="project-card-bottom">
          <Link
            to={"/projects/" + project.id}
            className="project-case-link"
          >
            View case study
            <ArrowUpRight size={17} />
          </Link>

          <LiveProjectLink projectId={project.id} />
{project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="project-repo-link"
            >
              GitHub
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
