import PortfolioPage from "../components/ui/PortfolioPage";
import UpdatesFeed from "../components/updates/UpdatesFeed";

export default function Updates() {
  return (
    <PortfolioPage
      eyebrow="Development journal"
      title="Always."
      accent="Evolving."
      description="Current developments across engineering projects, research and portfolio improvements."
    >
      <UpdatesFeed />
    </PortfolioPage>
  );
}
