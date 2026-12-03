import LiveProjectLink from "../projects/LiveProjectLink";
import { Link } from "react-router-dom";
import {
  ArrowUpRight,
  Code2,
  Database,
  AudioWaveform,
  ShoppingBag,
} from "lucide-react";

import { featuredProjects } from "../../data/featuredProjects";
import SectionHeader from "./SectionHeader";
import Reveal from "./Reveal";

const icons = {
  code: Code2,
  database: Database,
  audio: AudioWaveform,
  shop: ShoppingBag,
};

export default function FeaturedProjects() {
  return (
    <section className="premium-section" id="featured-projects">
      <Reveal>
        <SectionHeader
          number="01"
          eyebrow="Selected work"
          title="Ideas into"
          highlight="reality."
          description="Exploring the intersection of artificial intelligence, software engineering and real-world problem solving."
        />
      </Reveal>

      <div className="premium-project-grid">
        {featuredProjects.map((project, index) => {
          const Icon = icons[project.icon as keyof typeof icons];

          return (
            <Reveal key={project.id} delay={index * 0.08}>
              <article className="premium-project-card">
                <div className="premium-project-visual">
                  <span className="premium-project-number">
                    {project.number}
                  </span>

                  <div className="premium-orbit orbit-one" />
                  <div className="premium-orbit orbit-two" />

                  <div className="premium-project-icon">
                    <Icon size={64} strokeWidth={1.2} />
                  </div>

                  <span className="premium-project-status">
                    {project.status}
                  </span>
                </div>

                <div className="premium-project-content">
                  <p className="premium-eyebrow">
                    {project.category}
                  </p>

                  <h3>{project.title}</h3>
                  <p>{project.description}</p>

                  <div className="premium-tags">
                    {project.technologies.map((technology) => (
                      <span key={technology}>{technology}</span>
                    ))}
                  </div>

                  
                  <Link
                    to={"/projects/" + project.id}
                    className="premium-text-link"
                    style={{ marginRight: 18 }}
                  >
                    View case study <ArrowUpRight size={16} />
                  </Link>

                  <LiveProjectLink projectId={project.id} />
{project.github && (
                    <a
                      className="premium-text-link"
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      View repository <ArrowUpRight size={16} />
                    </a>
                  )}
                </div>
              </article>
            </Reveal>
          );
        })}
      </div>

      <div className="premium-section-action">
        <Link to="/projects" className="premium-button">
          Explore all projects <ArrowUpRight size={18} />
        </Link>
      </div>
    </section>
  );
}
