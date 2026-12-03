import { Brain, BookOpen, GraduationCap } from "lucide-react";
import { dissertation } from "../../data/research";

export default function DissertationOverview() {
  return (
    <section className="career-section">
      <article className="research-feature">
        <div>
          <p className="career-eyebrow">
            Featured MSc dissertation
          </p>

          <h2>{dissertation.title}</h2>

          <p className="career-description">
            {dissertation.description}
          </p>

          <div className="research-meta">
            <span>
              <GraduationCap size={19} />
              {dissertation.institution}
            </span>

            <span>
              <BookOpen size={19} />
              {dissertation.programme}
            </span>
          </div>

          <div className="career-tags">
            {dissertation.keywords.map((keyword) => (
              <span key={keyword}>{keyword}</span>
            ))}
          </div>

          <span className="career-status research-status">
            {dissertation.status}
          </span>
        </div>

        <div className="research-brain-visual">
          <div className="research-orbit orbit-one" />
          <div className="research-orbit orbit-two" />
          <div className="research-brain-core">
            <Brain size={110} strokeWidth={1.1} />
          </div>
          <span className="research-visual-label">
            CONTEXTUAL INTELLIGENCE
          </span>
        </div>
      </article>

      <div className="career-grid research-problem-grid">
        <article className="career-small-card">
          <p className="career-eyebrow">Research problem</p>
          <h3>Understanding context.</h3>
          <p className="career-description">
            {dissertation.problem}
          </p>
        </article>

        <article className="career-small-card">
          <p className="career-eyebrow">Research aim</p>
          <h3>Beyond isolated text.</h3>
          <p className="career-description">
            {dissertation.aim}
          </p>
        </article>
      </div>
    </section>
  );
}
