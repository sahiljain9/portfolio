import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";

import CareerPageHero from "../components/ui/CareerPageHero";
import HomeFooter from "../components/home/HomeFooter";

import SkillsOverview from "../components/skills/SkillsOverview";
import SkillFilters from "../components/skills/SkillFilters";
import SkillsGrid from "../components/skills/SkillsGrid";
import SkillDetails from "../components/skills/SkillDetails";
import EngineeringWorkflow from "../components/skills/EngineeringWorkflow";

import { skills } from "../data/skills";
import type { Skill } from "../data/skills";

import "../styles/career.css";
import "../styles/skills.css";

export default function Skills() {
  const [category, setCategory] =
    useState("All Skills");

  const [search, setSearch] = useState("");

  const [selectedSkill, setSelectedSkill] =
    useState<Skill | null>(null);

  const filteredSkills = useMemo(() => {
    const query = search.trim().toLowerCase();

    return skills.filter((skill) => {
      const matchesCategory =
        category === "All Skills" ||
        skill.category === category;

      const searchableText = [
        skill.name,
        skill.category,
        skill.description,
        ...skill.applications,
      ].join(" ").toLowerCase();

      return (
        matchesCategory &&
        searchableText.includes(query)
      );
    });
  }, [category, search]);

  return (
    <>
      <main className="career-page skills-page">
        <CareerPageHero
          eyebrow="The technical toolkit"
          title="Skills."
          accent="Built through practice."
          description="An evolving collection of technologies, engineering practices and technical knowledge developed through academic research and practical projects."
        />

        <div className="career-container">
          <SkillsOverview />

          <section className="career-section">
            <p className="career-eyebrow">
              Explore the toolkit
            </p>

            <h2 className="career-section-title">
              Technologies I work with.
            </h2>

            <SkillFilters
              category={category}
              search={search}
              onCategoryChange={setCategory}
              onSearchChange={setSearch}
            />

            <p
              className="skills-result-count"
              aria-live="polite"
            >
              Showing {filteredSkills.length} of{" "}
              {skills.length} skills
            </p>

            <SkillsGrid
              skills={filteredSkills}
              onSelect={setSelectedSkill}
            />
          </section>

          <EngineeringWorkflow />

          <section className="career-cta">
            <p className="career-eyebrow">
              Knowledge into practice
            </p>

            <h2>See the skills in action.</h2>

            <p>
              Explore the engineering projects,
              applications and research behind
              these technical skills.
            </p>

            <div className="career-actions">
              <Link
                to="/projects"
                className="career-primary-button"
              >
                Explore projects
                <ArrowUpRight size={17} />
              </Link>

              <Link
                to="/research"
                className="career-secondary-button"
              >
                Explore research
                <ArrowUpRight size={17} />
              </Link>
            </div>
          </section>
        </div>
      </main>

      {selectedSkill && (
        <SkillDetails
          key={selectedSkill.id}
          skill={selectedSkill}
          onClose={() => setSelectedSkill(null)}
        />
      )}

      <HomeFooter />
    </>
  );
}
