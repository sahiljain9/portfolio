import { profile } from "../../data/profile";
import Reveal from "../home/Reveal";

export default function AboutInterests() {
  return (
    <section className="about-container about-section">
      <Reveal>
        <div className="about-interests-card">
          <p className="about-eyebrow">
            06 — Areas of interest
          </p>

          <h2 className="about-section-title">
            Always <span>exploring.</span>
          </h2>

          <div className="about-interest-tags">
            {profile.interests.map((interest) => (
              <span key={interest}>{interest}</span>
            ))}
          </div>
        </div>
      </Reveal>
    </section>
  );
}
