import { Trophy } from "lucide-react";
import PortfolioCard from "../ui/PortfolioCard";
import { achievements } from "../../data/achievements";

export default function AchievementGrid() {
  return (
    <section className="career-section">
      <h2 className="career-section-title">
        Meaningful milestones.
      </h2>

      <div className="module-grid">
        {achievements.map((item) => (
          <PortfolioCard
            key={item.title}
            title={item.title}
            description={item.description}
            status={item.category}
            tags={item.tags}
            icon={<Trophy size={30} strokeWidth={1.5} />}
          />
        ))}
      </div>
    </section>
  );
}
