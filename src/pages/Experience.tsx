import { useState } from "react";

import CareerPageHero from "../components/ui/CareerPageHero";
import CareerCTA from "../components/ui/CareerCTA";

import ExperienceFilters from "../components/experience/ExperienceFilters";
import ExperienceCard from "../components/experience/ExperienceCard";
import ProfessionalStrengths from "../components/experience/ProfessionalStrengths";

import HomeFooter from "../components/home/HomeFooter";
import Reveal from "../components/home/Reveal";

import { experience } from "../data/experience";

import "../styles/career.css";
import "../styles/experience.css";

export default function Experience() {
  const [category, setCategory] =
    useState("All Experience");

  const filteredExperience = experience.filter(
    (item) =>
      category === "All Experience" ||
      item.category === category
  );

  return (
    <>
      <main className="career-page experience-page">
        <CareerPageHero
          eyebrow="The professional journey"
          title="Experience."
          accent="Beyond theory."
          description="Practical technical experience, independent engineering projects and professional development."
        />

        <div className="career-container">
          <section className="career-section">
            <Reveal>
              <p className="career-eyebrow">
                01 — Experience overview
              </p>

              <h2 className="career-section-title">
                Learning through work.
              </h2>
            </Reveal>

            <ExperienceFilters
              active={category}
              onChange={setCategory}
            />

            <p
              className="experience-result-count"
              aria-live="polite"
            >
              Showing {filteredExperience.length} experience entries
            </p>

            <div className="experience-list">
              {filteredExperience.map((item, index) => (
                <Reveal
                  key={item.id}
                  delay={index * 0.08}
                >
                  <ExperienceCard item={item} />
                </Reveal>
              ))}
            </div>
          </section>

          <ProfessionalStrengths />
          <CareerCTA />
        </div>
      </main>

      <HomeFooter />
    </>
  );
}
