import { researchObjectives } from "../../data/research";

export default function ResearchObjectives() {
  return (
    <section className="career-section">
      <p className="career-eyebrow">
        Research direction
      </p>

      <h2 className="career-section-title">
        What I am investigating.
      </h2>

      <div className="research-three-grid">
        {researchObjectives.map((objective) => (
          <article
            className="career-small-card"
            key={objective.number}
          >
            <span className="research-number">
              {objective.number}
            </span>

            <h3>{objective.title}</h3>

            <p className="career-description">
              {objective.description}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}
