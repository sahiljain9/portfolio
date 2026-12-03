import { useMemo, useState } from "react";

import ProjectsHero from "../components/projects/ProjectsHero";
import ProjectFilters from "../components/projects/ProjectFilters";
import ProjectGrid from "../components/projects/ProjectGrid";
import HomeFooter from "../components/home/HomeFooter";

import { projects } from "../data/projects";

import "../styles/projects.css";

export default function Projects() {
  const [category, setCategory] = useState("All Projects");
  const [search, setSearch] = useState("");

  const filteredProjects = useMemo(() => {
    const query = search.trim().toLowerCase();

    return projects.filter((project) => {
      const matchesCategory =
        category === "All Projects" ||
        project.category === category;

      const searchableText = [
        project.title,
        project.description,
        project.category,
        ...project.technologies,
      ].join(" ").toLowerCase();

      return (
        matchesCategory &&
        searchableText.includes(query)
      );
    });
  }, [category, search]);

  return (
    <>
      <main className="projects-page">
        <ProjectsHero />

        <section className="projects-container">
          <ProjectFilters
            category={category}
            search={search}
            onCategoryChange={setCategory}
            onSearchChange={setSearch}
          />

          <p
            className="projects-result-count"
            aria-live="polite"
          >
            Showing {filteredProjects.length} of{" "}
            {projects.length} projects
          </p>

          <ProjectGrid projects={filteredProjects} />
        </section>
      </main>

      <HomeFooter />
    </>
  );
}
