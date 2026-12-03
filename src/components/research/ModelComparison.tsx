const modelFamilies = [
  {
    name: "Traditional Machine Learning",
    description:
      "Feature-based classification and interpretable baseline comparisons.",
  },
  {
    name: "Neural Network Models",
    description:
      "Learning text representations using neural architectures.",
  },
  {
    name: "Transformer Models",
    description:
      "Contextual language representations for conversation classification.",
  },
];

export default function ModelComparison() {
  return (
    <section className="career-section">
      <p className="career-eyebrow">
        Comparative modelling
      </p>

      <h2 className="career-section-title">
        Six models. One research framework.
      </h2>

      <div className="research-three-grid">
        {modelFamilies.map((family) => (
          <article
            className="career-small-card"
            key={family.name}
          >
            <h3>{family.name}</h3>

            <p className="career-description">
              {family.description}
            </p>
          </article>
        ))}
      </div>

      <div className="research-comparison">
        <h3>Experimental configurations</h3>

        <div className="research-table-wrap">
          <table>
            <thead>
              <tr>
                <th scope="col">Configuration</th>
                <th scope="col">Input</th>
                <th scope="col">Purpose</th>
              </tr>
            </thead>

            <tbody>
              <tr>
                <td>Reply-only baseline</td>
                <td>Reply</td>
                <td>Baseline comparison</td>
              </tr>

              <tr>
                <td>Conversation-aware</td>
                <td>Original comment + reply</td>
                <td>Context contribution</td>
              </tr>

              <tr>
                <td>Adaptive context</td>
                <td>Selected contextual information</td>
                <td>Context selection investigation</td>
              </tr>
            </tbody>
          </table>
        </div>

        <p className="research-note">
          Planned experimental configurations.
          Final model selection and results will be
          updated following research validation.
        </p>
      </div>
    </section>
  );
}
