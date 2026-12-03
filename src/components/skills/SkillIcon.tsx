import {
  Code2,
  Brain,
  Monitor,
  Server,
  Database,
  ShieldCheck,
  GitBranch,
} from "lucide-react";

import type { Skill } from "../../data/skills";

const categoryIcons = {
  Languages: Code2,
  "AI & ML": Brain,
  Frontend: Monitor,
  Backend: Server,
  Database: Database,
  Testing: ShieldCheck,
  DevOps: GitBranch,
};

export default function SkillIcon({
  skill,
  size = 36,
}: {
  skill: Skill;
  size?: number;
}) {
  const Icon =
    categoryIcons[
      skill.category as keyof typeof categoryIcons
    ] ?? Code2;

  return (
    <div
      className="skill-icon"
      style={{ color: skill.color }}
    >
      <Icon size={size} strokeWidth={1.5} />
    </div>
  );
}
