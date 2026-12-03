import PortfolioPage from "../components/ui/PortfolioPage";
import JourneyTimeline from "../components/journey/JourneyTimeline";

export default function Journey() {
  return (
    <PortfolioPage
      eyebrow="The personal journey"
      title="Progress."
      accent="Without borders."
      description="An evolving journey through education, professional experience, research and engineering."
    >
      <JourneyTimeline />
    </PortfolioPage>
  );
}
