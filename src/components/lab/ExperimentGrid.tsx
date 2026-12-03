import LiveProjectLink from "../projects/LiveProjectLink";
import { useState } from "react";
import { Link } from "react-router-dom";
import { FlaskConical, ArrowUpRight } from "lucide-react";

import { experiments } from "../../data/lab";
import PortfolioCard from "../ui/PortfolioCard";

const categories = [
  "All",
  "Artificial Intelligence",
  "Software Engineering",
  "Infrastructure",
];

export default function ExperimentGrid() {
  const [category, setCategory] = useState("All");

  const visible = experiments.filter(
    (item) => category === "All" || item.category === category
  );

  return (
    <section className="career-section">
      <p className="career-eyebrow">Experimental workspace</p>
      <h2 className="career-section-title">
        Ideas worth exploring.
      </h2>

      <div className="module-filters">
        {categories.map((item) => (
          <button
            key={item}
            type="button"
            aria-pressed={category === item}
            className={category === item ? "active" : ""}
            onClick={() => setCategory(item)}
          >
            {item}
          </button>
        ))}
      </div>

      <div className="module-grid">
        {visible.map((item) => (
          <PortfolioCard
            key={item.id}
            title={item.title}
            description={item.description}
            status={item.status}
            tags={item.tags}
            icon={<FlaskConical size={30} />}
          >
            <LiveProjectLink projectId={item.route.replace("/projects/", "")} />
{item.route && (
              <Link to={item.route} className="career-text-link">
                Explore work <ArrowUpRight size={17} />
              </Link>
            )}
          </PortfolioCard>
        ))}
      </div>
    </section>
  );
}
