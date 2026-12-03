import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";

import CareerPageHero from "../components/ui/CareerPageHero";
import HomeFooter from "../components/home/HomeFooter";

import DissertationOverview from "../components/research/DissertationOverview";
import ResearchObjectives from "../components/research/ResearchObjectives";
import ConversationDemo from "../components/research/ConversationDemo";
import ResearchMethodology from "../components/research/ResearchMethodology";
import ModelComparison from "../components/research/ModelComparison";
import ResearchEvaluation from "../components/research/ResearchEvaluation";

import "../styles/career.css";
import "../styles/research.css";

export default function Research() {
  return (
    <>
      <main className="career-page research-page">
        <CareerPageHero
          eyebrow="Research & innovation"
          title="Intelligence."
          accent="With purpose."
          description="Exploring artificial intelligence, natural language processing and responsible machine learning through applied academic research."
        />

        <div className="career-container">
          <DissertationOverview />
          <ResearchObjectives />
          <ConversationDemo />
          <ResearchMethodology />
          <ModelComparison />
          <ResearchEvaluation />

          <section className="career-cta">
            <p className="career-eyebrow">
              Research into engineering
            </p>

            <h2>Turning ideas into impact.</h2>

            <p>
              Explore the technical projects and
              engineering work behind my research journey.
            </p>

            <div className="career-actions">
              <Link
                to="/projects"
                className="career-primary-button"
              >
                Explore projects
                <ArrowUpRight size={17} />
              </Link>

              <Link
                to="/contact"
                className="career-secondary-button"
              >
                Discuss research
                <ArrowUpRight size={17} />
              </Link>
            </div>
          </section>
        </div>
      </main>

      <HomeFooter />
    </>
  );
}
