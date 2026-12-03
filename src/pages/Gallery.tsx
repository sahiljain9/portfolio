import PortfolioPage from "../components/ui/PortfolioPage";
import GalleryGrid from "../components/gallery/GalleryGrid";

export default function Gallery() {
  return (
    <PortfolioPage
      eyebrow="The visual archive"
      title="Moments."
      accent="Worth keeping."
      description="A visual collection of projects, experiences and personal milestones."
    >
      <GalleryGrid />
    </PortfolioPage>
  );
}
