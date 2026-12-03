import PortfolioPage from "../components/ui/PortfolioPage";
import CertificationGrid from "../components/certifications/CertificationGrid";

export default function Certifications() {
  return (
    <PortfolioPage
      eyebrow="Professional credentials"
      title="Learning."
      accent="Documented."
      description="A dedicated collection of verified qualifications and professional development credentials."
    >
      <CertificationGrid />
    </PortfolioPage>
  );
}
