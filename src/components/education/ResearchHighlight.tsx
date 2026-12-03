import { Link } from "react-router-dom";
import {
  Brain,
  ArrowUpRight,
} from "lucide-react";

import Reveal from "../home/Reveal";

export default function ResearchHighlight() {
  return (
    <section className="career-section">
      <Reveal>
        <div className="career-research-card">
          <div>
            <p className="career-eyebrow">
              03 — MSc dissertation
            </p>

            <h2>
              Conversation-Aware
              Hate Speech Detection.
            </h2>

            <p className="career-description">
              Investigating the role of conversational
              context in distinguishing between
              endorsing, condemning and neutral replies
              using machine learning and deep learning.
            </p>

            <span className="career-status">
              Research in progress
            </span>

            <div className="career-actions">
              <Link
                to="/projects/hate-speech-detection"
                className="career-primary-button"
              >
                Explore research
                <ArrowUpRight size={17} />
              </Link>
            </div>
          </div>

          <div className="career-research-visual">
            <div className="career-research-ring" />

            <div className="career-research-icon">
              <Brain size={100} strokeWidth={1.1} />
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
