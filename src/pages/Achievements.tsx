import PortfolioPage from "../components/ui/PortfolioPage";
import AchievementGrid from "../components/achievements/AchievementGrid";

export default function Achievements() {
  return (
    <PortfolioPage
      eyebrow="Progress and milestones"
      title="Small steps."
      accent="Meaningful progress."
      description="Academic development and practical engineering milestones across my learning journey."
    >
      <AchievementGrid />
    </PortfolioPage>
  );
}
