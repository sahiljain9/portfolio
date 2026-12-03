import { skills } from "../../data/skills";
import { projects } from "../../data/projects";
import Reveal from "../home/Reveal";

export default function SkillsOverview() {
  const categories = new Set(
    skills.map((skill) => skill.category)
  );

  const stats = [
    {
      value: skills.length,
      label: "Technologies & skills",
    },
    {
      value: categories.size,
      label: "Technical domains",
    },
    {
      value: projects.length,
      label: "Featured projects",
    },
  ];

  return (
    <div className="skills-overview">
      {stats.map((stat, index) => (
        <Reveal key={stat.label} delay={index * 0.08}>
          <div className="skills-stat">
            <strong>{stat.value}</strong>
            <span>{stat.label}</span>
          </div>
        </Reveal>
      ))}
    </div>
  );
}
