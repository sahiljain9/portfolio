import PortfolioPage from "../components/ui/PortfolioPage";
import ActivityGrid from "../components/activities/ActivityGrid";

export default function Activities() {
  return (
    <PortfolioPage
      eyebrow="Learning in action"
      title="Stay curious."
      accent="Keep building."
      description="Independent learning, technical exploration and professional development."
    >
      <ActivityGrid />
    </PortfolioPage>
  );
}
