import { Link, useParams } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";

import { projects } from "../data/projects";

import ProjectDetailHero from "../components/projects/ProjectDetailHero";
import ProjectOverview from "../components/projects/ProjectOverview";
import ProjectArchitecture from "../components/projects/ProjectArchitecture";
import ProjectTechnical from "../components/projects/ProjectTechnical";
import HomeFooter from "../components/home/HomeFooter";

import "../styles/projects.css";

export default function ProjectDetail() {
  const { projectId } = useParams();

  const project = projects.find(
    (item) => item.id === projectId
  );

  if (!project) {
    return (
      <main className="projects-empty project-not-found">
        <h1>Project not found.</h1>

        <Link
          to="/projects"
          className="project-primary-button"
        >
          Return to projects
        </Link>
      </main>
    );
  }

  const nextProject = projects[
    (projects.indexOf(project) + 1) % projects.length
  ];

  return (
    <>
      <main className="project-detail-page">
        <div className="projects-container">
          <ProjectDetailHero project={project} />

          <ProjectOverview project={project} />

          <ProjectArchitecture
            steps={project.architecture}
          />

          <ProjectTechnical project={project} />

          <Link
            to={"/projects/" + nextProject.id}
            className="project-next-card"
          >
            <div>
              <p className="projects-eyebrow">
                Next project
              </p>

              <h2>{nextProject.title}</h2>
            </div>

            <ArrowUpRight size={32} />
          </Link>
        </div>
      </main>

      <HomeFooter />
    </>
  );
}
