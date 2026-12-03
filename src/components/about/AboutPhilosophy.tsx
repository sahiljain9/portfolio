import Reveal from "../home/Reveal";

const principles = [
  {
    title: "Think.",
    description:
      "Understand the problem before choosing the technology.",
  },
  {
    title: "Build.",
    description:
      "Transform ideas into practical, reliable and useful solutions.",
  },
  {
    title: "Evolve.",
    description:
      "Keep learning, testing and improving with every project.",
  },
];

export default function AboutPhilosophy() {
  return (
    <section className="about-container about-section">
      <Reveal>
        <p className="about-eyebrow">
          05 — Engineering philosophy
        </p>

        <h2 className="about-section-title">
          Built around
          <span> three principles.</span>
        </h2>
      </Reveal>

      <div className="about-philosophy-grid">
        {principles.map((item, index) => (
          <Reveal key={item.title} delay={index * 0.1}>
            <article className="about-philosophy-card">
              <small>
                {String(index + 1).padStart(2, "0")}
              </small>

              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
