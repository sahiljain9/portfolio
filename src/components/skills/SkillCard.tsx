import { ArrowUpRight } from "lucide-react";
import type { Skill } from "../../data/skills";
import SkillIcon from "./SkillIcon";

interface SkillCardProps {
  skill: Skill;
  onSelect: (skill: Skill) => void;
}

export default function SkillCard({
  skill,
  onSelect,
}: SkillCardProps) {
  return (
    <button
      type="button"
      className="skill-card"
      aria-haspopup="dialog"
      onClick={() => onSelect(skill)}
    >
      <div className="skill-card-top">
        <SkillIcon skill={skill} />

        <ArrowUpRight
          size={19}
          className="skill-card-arrow"
        />
      </div>

      <div>
        <p className="skill-card-category">
          {skill.category}
        </p>

        <h3>{skill.name}</h3>
      </div>

      <p className="skill-card-description">
        {skill.description}
      </p>

      <span className="skill-card-footer">
        {skill.projects.length > 0
          ? `${skill.projects.length} related projects`
          : "View technical details"}
      </span>
    </button>
  );
}
