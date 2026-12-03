import { MapPin, GraduationCap, Code2 } from "lucide-react";
import { journey } from "../../data/journey";

export default function JourneyTimeline() {
  return (
    <section className="career-section">
      <div className="module-feature">
        <div className="journey-country">
          <span>IN</span>
          <h3>India</h3>
        </div>

        <div className="journey-connection">
          <div />
          <span>Learning without borders</span>
          <div />
        </div>

        <div className="journey-country">
          <span>IE</span>
          <h3>Ireland</h3>
        </div>
      </div>

      <h2 className="career-section-title">The milestones.</h2>

      <div className="module-timeline">
        {journey.map((item, index) => (
          <article className="module-timeline-item" key={item.title}>
            <div className="module-timeline-icon">
              {item.category === "Education"
                ? <GraduationCap size={24} />
                : <Code2 size={24} />}
            </div>

            <div className="module-card">
              <p className="career-eyebrow">
                {String(index + 1).padStart(2, "0")} — {item.period}
              </p>

              <h3>{item.title}</h3>

              <p className="career-description">{item.description}</p>

              <div className="career-meta">
                <span><MapPin size={16} /> {item.location}</span>
                <span>{item.category}</span>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
