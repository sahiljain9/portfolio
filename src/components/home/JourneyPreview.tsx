import { Link } from "react-router-dom";
import {
  GraduationCap,
  Briefcase,
  ArrowUpRight,
} from "lucide-react";

import SectionHeader from "./SectionHeader";
import Reveal from "./Reveal";

export default function JourneyPreview() {
  return (
    <section className="premium-section">
      <Reveal>
        <SectionHeader
          number="03"
          eyebrow="Education and experience"
          title="Always learning."
          highlight="Always evolving."
        />
      </Reveal>

      <div className="premium-journey-grid">
        <Reveal>
          <article className="premium-journey-card">
            <GraduationCap size={36} strokeWidth={1.4} />

            <p className="premium-eyebrow">Education</p>

            <div className="premium-timeline">
              <div className="premium-timeline-item">
                <span>2026 — 2027 (Expected)</span>
                <h3>MSc Artificial Intelligence</h3>
                <p>Dublin Business School, Ireland</p>
              </div>

              <div className="premium-timeline-item">
                <span>Undergraduate degree</span>
                <h3>B.Tech Artificial Intelligence & Data Science</h3>
                <p>India</p>
              </div>
            </div>

            <Link to="/education" className="premium-text-link">
              Education details <ArrowUpRight size={16} />
            </Link>
          </article>
        </Reveal>

        <Reveal delay={0.1}>
          <article className="premium-journey-card">
            <Briefcase size={36} strokeWidth={1.4} />

            <p className="premium-eyebrow">Experience</p>

            <div className="premium-timeline">
              <div className="premium-timeline-item">
                <span>Internship</span>
                <h3>Data Science</h3>
                <p>
                  Data analysis, validation and practical
                  problem solving.
                </p>
              </div>

              <div className="premium-timeline-item">
                <span>Professional development</span>
                <h3>Independent Engineering Projects</h3>
                <p>
                  Full-stack applications, AI prototypes
                  and database engineering.
                </p>
              </div>
            </div>

            <Link to="/experience" className="premium-text-link">
              Experience details <ArrowUpRight size={16} />
            </Link>
          </article>
        </Reveal>
      </div>
    </section>
  );
}
