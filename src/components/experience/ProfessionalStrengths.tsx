import {
  Brain,
  Code2,
  ShieldCheck,
  BookOpen,
} from "lucide-react";

import {
  professionalStrengths,
} from "../../data/experience";

import Reveal from "../home/Reveal";

const icons = [
  Brain,
  Code2,
  ShieldCheck,
  BookOpen,
];

export default function ProfessionalStrengths() {
  return (
    <section className="career-section">
      <Reveal>
        <p className="career-eyebrow">
          02 — Professional development
        </p>

        <h2 className="career-section-title">
          How I approach work.
        </h2>
      </Reveal>

      <div className="career-grid">
        {professionalStrengths.map((item, index) => {
          const Icon = icons[index];

          return (
            <Reveal
              key={item.title}
              delay={index * 0.08}
            >
              <article className="career-small-card">
                <div className="career-icon-box">
                  <Icon size={28} strokeWidth={1.5} />
                </div>

                <h3>{item.title}</h3>

                <p className="career-description">
                  {item.description}
                </p>
              </article>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
