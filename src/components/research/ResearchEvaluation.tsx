import { evaluationMetrics } from "../../data/research";

export default function ResearchEvaluation() {
  return (
    <section className="career-section">
      <p className="career-eyebrow">
        Experimental evaluation
      </p>

      <h2 className="career-section-title">
        Measuring performance.
      </h2>

      <div className="research-metrics-grid">
        {evaluationMetrics.map((metric) => (
          <article
            className="career-small-card research-metric"
            key={metric.name}
          >
            <p className="career-eyebrow">
              {metric.name}
            </p>

            <strong>—</strong>

            <span className="career-status">
              Results pending
            </span>

            <p className="career-description">
              {metric.description}
            </p>
          </article>
        ))}
      </div>

      <div className="research-results-notice">
        <h3>Research results in development</h3>

        <p className="career-description">
          Verified experimental results, model comparison
          charts, confusion matrices and error analysis
          will be published when the experiments are
          completed and validated.
        </p>
      </div>
    </section>
  );
}
