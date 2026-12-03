import {
  GraduationCap,
  Globe,
  Briefcase,
  Code2,
  ArrowRight,
} from "lucide-react";

import Reveal from "../home/Reveal";

const journey = [
  {
    icon: GraduationCap,
    label: "Academic foundation",
    title: "B.Tech Artificial Intelligence & Data Science",
    description:
      "Developed a foundation in programming, artificial intelligence and data science in India.",
  },
  {
    icon: Briefcase,
    label: "Practical learning",
    title: "Data Science Internship",
    description:
      "Practical experience in data analysis, validation and technical problem solving.",
  },
  {
    icon: Globe,
    label: "2026 — 2027 (Expected)",
    title: "MSc Artificial Intelligence",
    description:
      "Dublin Business School, Ireland.",
  },
  {
    icon: Code2,
    label: "Ongoing",
    title: "Independent Engineering Projects",
    description:
      "Building AI prototypes, software platforms, database projects and research applications.",
  },
];

export default function AboutJourney() {
  return (
    <section className="about-container about-section">
      <Reveal>
        <p className="about-eyebrow">
          04 — My journey
        </p>

        <h2 className="about-section-title">
          Different places.
          <br />
          <span>One direction.</span>
        </h2>
      </Reveal>

      <Reveal>
        <div className="about-country-card">
          <div>
            <small>ORIGIN</small>
            <h3>India</h3>
            <p>Academic foundation</p>
          </div>

          <div className="about-country-route">
            <span />
            <ArrowRight size={25} />
            <span />
          </div>

          <div>
            <small>CURRENT BASE</small>
            <h3>Ireland</h3>
            <p>Learning and building</p>
          </div>
        </div>
      </Reveal>

      <div className="about-timeline">
        {journey.map((item, index) => (
          <Reveal key={item.title} delay={index * 0.08}>
            <article className="about-timeline-row">
              <div className="about-timeline-icon">
                <item.icon size={23} strokeWidth={1.5} />
              </div>

              <div className="about-timeline-content">
                <small>{item.label}</small>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
