import CareerPageHero from "../components/ui/CareerPageHero";
import CareerCTA from "../components/ui/CareerCTA";

import EducationTimeline from "../components/education/EducationTimeline";
import AcademicProjects from "../components/education/AcademicProjects";
import ResearchHighlight from "../components/education/ResearchHighlight";

import HomeFooter from "../components/home/HomeFooter";

import "../styles/career.css";
import "../styles/education.css";

export default function Education() {
  return (
    <>
      <main className="career-page education-page">
        <CareerPageHero
          eyebrow="The academic journey"
          title="Knowledge."
          accent="In motion."
          description="An academic journey through artificial intelligence, data science, research and practical engineering."
        />

        <div className="career-container">
          <EducationTimeline />
          <AcademicProjects />
          <ResearchHighlight />
          <CareerCTA educationPage />
        </div>
      </main>

      <HomeFooter />
    </>
  );
}
