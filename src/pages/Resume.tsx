import ResumePDF from "../components/resume/ResumePDF";
import PortfolioPage from "../components/ui/PortfolioPage";
import ResumeDocument from "../components/resume/ResumeDocument";

export default function Resume() {
  return (
    <PortfolioPage
      eyebrow="Professional profile"
      title="Experience."
      accent="On paper."
      description="A consolidated overview of my technical skills, education, research and professional experience."
    >
      <ResumePDF />
      <ResumeDocument />
    </PortfolioPage>
  );
}
