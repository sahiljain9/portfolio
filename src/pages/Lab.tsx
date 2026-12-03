import PortfolioPage from "../components/ui/PortfolioPage";
import ExperimentGrid from "../components/lab/ExperimentGrid";

export default function Lab() {
  return (
    <PortfolioPage
      eyebrow="Innovation laboratory"
      title="Imagine."
      accent="Experiment. Build."
      description="An evolving workspace for artificial intelligence, software engineering and emerging technology."
    >
      <ExperimentGrid />
    </PortfolioPage>
  );
}
