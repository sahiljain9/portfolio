import {
  GraduationCap,
  MapPin,
  CalendarDays,
  CheckCircle,
} from "lucide-react";

import { education } from "../../data/education";
import Reveal from "../home/Reveal";

export default function EducationTimeline() {
  return (
    <section className="career-section">
      <Reveal>
        <p className="career-eyebrow">
          01 — Academic qualifications
        </p>

        <h2 className="career-section-title">
          The foundation.
        </h2>
      </Reveal>

      <div className="career-timeline">
        {education.map((item, index) => (
          <Reveal key={item.id} delay={index * 0.1}>
            <div className="career-timeline-row">
              <div className="career-timeline-marker">
                <GraduationCap
                  size={25}
                  strokeWidth={1.5}
                />
              </div>

              <article className="career-card">
                <div className="career-card-heading">
                  <div>
                    <p className="career-eyebrow">
                      {index === 0
                        ? "Postgraduate"
                        : "Undergraduate"}
                    </p>

                    <h3>{item.degree}</h3>

                    {item.institution && (
                      <p className="career-institution">
                        {item.institution}
                      </p>
                    )}
                  </div>

                  <span className="career-status">
                    {item.status}
                  </span>
                </div>

                <div className="career-meta">
                  <span>
                    <MapPin size={16} />
                    {item.location}
                  </span>

                  {item.period && (
                    <span>
                      <CalendarDays size={16} />
                      {item.period}
                    </span>
                  )}
                </div>

                <p className="career-description">
                  {item.description}
                </p>

                <div className="career-card-divider" />

                <h4>Areas of study</h4>

                <div className="career-tags">
                  {item.modules.map((module) => (
                    <span key={module}>{module}</span>
                  ))}
                </div>

                <h4>Academic highlights</h4>

                <div className="career-check-list">
                  {item.highlights.map((highlight) => (
                    <div key={highlight}>
                      <CheckCircle size={18} />
                      <span>{highlight}</span>
                    </div>
                  ))}
                </div>
              </article>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
