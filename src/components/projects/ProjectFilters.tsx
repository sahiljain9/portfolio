import { Search, X } from "lucide-react";
import { projectCategories } from "../../data/projects";

interface ProjectFiltersProps {
  category: string;
  search: string;
  onCategoryChange: (value: string) => void;
  onSearchChange: (value: string) => void;
}

export default function ProjectFilters({
  category,
  search,
  onCategoryChange,
  onSearchChange,
}: ProjectFiltersProps) {
  return (
    <div className="projects-filter-panel">
      <div
        className="projects-filters"
        role="group"
        aria-label="Filter projects by category"
      >
        {projectCategories.map((item) => (
          <button
            key={item}
            type="button"
            aria-pressed={category === item}
            className={
              category === item
                ? "project-filter active"
                : "project-filter"
            }
            onClick={() => onCategoryChange(item)}
          >
            {item}
          </button>
        ))}
      </div>

      <div className="projects-search">
        <Search size={19} />

        <input
          type="search"
          aria-label="Search projects"
          placeholder="Search projects..."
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
            <X size={17} />
          </button>
        )}
      </div>
    </div>
  );
}
