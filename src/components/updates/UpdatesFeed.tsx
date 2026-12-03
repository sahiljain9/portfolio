import { Clock } from "lucide-react";
import { updates } from "../../data/updates";
import PortfolioCard from "../ui/PortfolioCard";

export default function UpdatesFeed() {
  return (
    <section className="career-section">
      <h2 className="career-section-title">Current developments.</h2>

      <div className="module-grid">
        {updates.map((item) => (
          <PortfolioCard
            key={item.title}
            title={item.title}
            description={item.description}
            status={item.status}
            tags={[item.category]}
            icon={<Clock size={28} />}
          />
        ))}
      </div>
    </section>
  );
}
