import Reveal from "../home/Reveal";

export default function AboutStory() {
  return (
    <section className="about-container about-section">
      <div className="about-story-grid">
        <Reveal>
          <p className="about-eyebrow">
            02 — My story
          </p>

          <h2 className="about-section-title">
            From curiosity
            <br />
            <span>to creation.</span>
          </h2>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="about-story-text">
            <p>
              My journey in technology began with an
              interest in artificial intelligence,
              programming and real-world problem solving.
            </p>

            <p>
              After studying Artificial Intelligence
              and Data Science in India, I continued
              my academic journey in Ireland through
              an MSc in Artificial Intelligence at
              Dublin Business School.
            </p>

            <p>
              Alongside my studies, I develop independent
              projects across machine learning, full-stack
              development, database engineering and
              software testing.
            </p>

            <p>
              My goal is to combine technical knowledge,
              thoughtful design and reliable engineering
              to create meaningful solutions.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
