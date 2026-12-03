import { Link } from "react-router-dom";
import { Brain, ArrowUpRight } from "lucide-react";
import SectionHeader from "./SectionHeader";
import Reveal from "./Reveal";

export default function ResearchPreview() {
  return (
    <section className="premium-section">
      <Reveal>
        <SectionHeader
          number="04"
          eyebrow="Research and innovation"
          title="Beyond the"
          highlight="algorithm."
        />
      </Reveal>

      <Reveal>
        <article className="premium-research-card">
          <div className="premium-research-visual">
            <div className="premium-orbit orbit-one" />
            <div className="premium-orbit orbit-two" />
            <Brain size={110} strokeWidth={0.8} />
          </div>

          <div className="premium-research-content">
            <p className="premium-eyebrow">
              MSc Research — In progress
            </p>

            <h3>Conversation-Aware Hate Speech Detection</h3>

            <p>
              Investigating how conversational context can
              improve the detection and interpretation of
              harmful online content using machine learning
              and deep learning approaches.
            </p>

            <div className="premium-tags">
              <span>NLP</span>
              <span>Machine Learning</span>
              <span>Transformers</span>
              <span>Responsible AI</span>
            </div>

            <Link to="/research" className="premium-text-link">
              Explore research <ArrowUpRight size={16} />
            </Link>
          </div>
        </article>
      </Reveal>
    </section>
  );
}
