import PortfolioPage from "../components/ui/PortfolioPage";
import GitHubDashboard from "../components/github/GitHubDashboard";

export default function GitHub() {
  return (
    <PortfolioPage
      eyebrow="Open development"
      title="Code."
      accent="In the open."
      description="Public repositories, engineering experiments and continuous development."
    >
      <GitHubDashboard />
    </PortfolioPage>
  );
}
