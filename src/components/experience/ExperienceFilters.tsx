const categories = [
  "All Experience",
  "Technical",
  "Projects",
  "Professional",
];

interface ExperienceFiltersProps {
  active: string;
  onChange: (value: string) => void;
}

export default function ExperienceFilters({
  active,
  onChange,
}: ExperienceFiltersProps) {
  return (
    <div
      className="career-filters"
      role="group"
      aria-label="Filter experience"
    >
      {categories.map((category) => (
        <button
          key={category}
          type="button"
          aria-pressed={active === category}
          className={
            active === category
              ? "career-filter active"
              : "career-filter"
          }
          onClick={() => onChange(category)}
        >
          {category}
        </button>
      ))}
    </div>
  );
}
