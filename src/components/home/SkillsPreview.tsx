import { Link } from "react-router-dom";
import {
  Brain,
  Code2,
  Database,
  Layers,
  ArrowUpRight,
} from "lucide-react";

import SectionHeader from "./SectionHeader";
import Reveal from "./Reveal";

const categories = [
  {
    title: "Artificial Intelligence",
    icon: Brain,
    skills: [
      "Machine Learning",
      "Deep Learning",
      "NLP",
      "Scikit-learn",
      "PyTorch",
    ],
  },
  {
    title: "Software Engineering",
    icon: Code2,
    skills: [
      "Python",
      "TypeScript",
      "JavaScript",
      "React",
      "Next.js",
    ],
  },
  {
    title: "Data Engineering",
    icon: Database,
    skills: [
      "SQL",
      "PostgreSQL",
      "Data Analysis",
      "Pandas",
      "Data Validation",
    ],
  },
  {
    title: "Backend & Tools",
    icon: Layers,
    skills: [
      "FastAPI",
      "REST APIs",
      "Git",
      "GitHub Actions",
      "Automated Testing",
    ],
  },
];

export default function SkillsPreview() {
  return (
    <section className="premium-section">
      <Reveal>
        <SectionHeader
          number="02"
          eyebrow="Technical expertise"
          title="My engineering"
          highlight="toolkit."
          description="Technologies and tools I use to learn, experiment and build intelligent applications."
        />
      </Reveal>

      <div className="premium-skills-grid">
        {categories.map((category, index) => (
          <Reveal key={category.title} delay={index * 0.08}>
            <article className="premium-skill-card">
              <category.icon size={32} strokeWidth={1.4} />

              <h3>{category.title}</h3>

              <div className="premium-tags">
                {category.skills.map((skill) => (
                  <span key={skill}>{skill}</span>
                ))}
              </div>
            </article>
          </Reveal>
        ))}
      </div>

      <div className="premium-section-action">
        <Link to="/skills" className="premium-button">
          Explore technical skills <ArrowUpRight size={18} />
        </Link>
      </div>
    </section>
  );
}
