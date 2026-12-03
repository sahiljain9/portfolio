import { Search, X } from "lucide-react";
import { skillCategories } from "../../data/skills";

interface SkillFiltersProps {
  category: string;
  search: string;
  onCategoryChange: (value: string) => void;
  onSearchChange: (value: string) => void;
}

export default function SkillFilters({
  category,
  search,
  onCategoryChange,
  onSearchChange,
}: SkillFiltersProps) {
  return (
    <div className="skills-filter-panel">
      <div
        className="skills-filters"
        role="group"
        aria-label="Filter technical skills"
      >
        {skillCategories.map((item) => (
          <button
            key={item}
            type="button"
            aria-pressed={category === item}
            className={
              category === item
                ? "skill-filter active"
                : "skill-filter"
            }
            onClick={() => onCategoryChange(item)}
          >
            {item}
          </button>
        ))}
      </div>

      <div className="skills-search">
        <Search size={19} />

        <input
          type="search"
          placeholder="Search technologies..."
          aria-label="Search technical skills"
          value={search}
          onChange={(event) =>
            onSearchChange(event.target.value)
          }
        />

        {search && (
          <button
            type="button"
            aria-label="Clear search"
            onClick={() => onSearchChange("")}
          >
            <X size={18} />
          </button>
        )}
      </div>
    </div>
  );
}
