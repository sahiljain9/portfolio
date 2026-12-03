import PortfolioPage from "../components/ui/PortfolioPage";
import PlaygroundWorkspace from "../components/playground/PlaygroundWorkspace";

export default function Playground() {
  return (
    <PortfolioPage
      eyebrow="Interactive engineering"
      title="Explore."
      accent="Learn by doing."
      description="A browser-based collection of interactive demonstrations for data, programming and software engineering."
    >
      <PlaygroundWorkspace />
    </PortfolioPage>
  );
}
