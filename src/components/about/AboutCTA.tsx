import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import Reveal from "../home/Reveal";

export default function AboutCTA() {
  return (
    <section className="about-cta">
      <Reveal>
        <p className="about-eyebrow">
          07 — What's next
        </p>

        <h2>
          Learning today.
          <br />
          <span>Building for tomorrow.</span>
        </h2>

        <p>
          Open to professional opportunities,
          collaborations and meaningful
          engineering challenges.
        </p>

        <div className="about-actions">
          <Link
            to="/contact"
            className="about-primary-button"
          >
            Let's connect
            <ArrowUpRight size={17} />
          </Link>

          <Link
            to="/projects"
            className="about-secondary-button"
          >
            View projects
            <ArrowUpRight size={17} />
          </Link>
        </div>
      </Reveal>
    </section>
  );
}
