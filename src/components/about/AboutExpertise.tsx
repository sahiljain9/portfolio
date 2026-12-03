import {
  Brain,
  Code2,
  Database,
  ShieldCheck,
} from "lucide-react";

import Reveal from "../home/Reveal";

const expertise = [
  {
    icon: Brain,
    title: "Artificial Intelligence",
    description:
      "Machine learning, deep learning, natural language processing and intelligent applications.",
  },
  {
    icon: Code2,
    title: "Software Engineering",
    description:
      "Building practical applications using modern frontend and backend technologies.",
  },
  {
    icon: Database,
    title: "Data Engineering",
    description:
      "Relational databases, SQL, structured data and reliable data workflows.",
  },
  {
    icon: ShieldCheck,
    title: "Software Quality",
    description:
      "Automated testing, data validation, debugging and application reliability.",
  },
];

export default function AboutExpertise() {
  return (
    <section className="about-container about-section">
      <Reveal>
        <p className="about-eyebrow">
          03 — What I do
        </p>

        <h2 className="about-section-title">
          Where curiosity
          <span> meets engineering.</span>
        </h2>
      </Reveal>

      <div className="about-expertise-grid">
        {expertise.map((item, index) => (
          <Reveal key={item.title} delay={index * 0.08}>
            <article className="about-card">
              <div className="about-card-top">
                <div className="about-icon-box">
                  <item.icon size={28} strokeWidth={1.5} />
                </div>

                <small>
                  {String(index + 1).padStart(2, "0")}
                </small>
              </div>

              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
