import { Activity } from "lucide-react";
import PortfolioCard from "../ui/PortfolioCard";
import { activities } from "../../data/activities";

export default function ActivityGrid() {
  return (
    <section className="career-section">
      <h2 className="career-section-title">
        Beyond the curriculum.
      </h2>

      <div className="module-grid">
        {activities.map((item) => (
          <PortfolioCard
            key={item.title}
            title={item.title}
            description={item.description}
            tags={item.tags}
            icon={<Activity size={28} />}
          />
        ))}
      </div>
    </section>
  );
}
