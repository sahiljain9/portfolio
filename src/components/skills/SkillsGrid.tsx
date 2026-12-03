import type { Skill } from "../../data/skills";
import SkillCard from "./SkillCard";
import Reveal from "../home/Reveal";

interface SkillsGridProps {
  skills: Skill[];
  onSelect: (skill: Skill) => void;
}

export default function SkillsGrid({
  skills,
  onSelect,
}: SkillsGridProps) {
  if (skills.length === 0) {
    return (
      <div className="skills-empty">
        <h2>No matching skills.</h2>
        <p>Try a different search or category.</p>
      </div>
    );
  }

  return (
    <div className="skills-grid">
      {skills.map((skill, index) => (
        <Reveal
          key={skill.id}
          delay={Math.min(index * 0.025, 0.2)}
        >
          <SkillCard
            skill={skill}
            onSelect={onSelect}
          />
        </Reveal>
      ))}
    </div>
  );
}
