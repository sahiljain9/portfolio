import {
  Briefcase,
  Code2,
  Database,
  MapPin,
  CalendarDays,
  CheckCircle,
  ArrowUpRight,
} from "lucide-react";

import { Link } from "react-router-dom";
import type { ExperienceRecord } from "../../data/experience";

export default function ExperienceCard({
  item,
}: {
  item: ExperienceRecord;
}) {
  const Icon =
    item.category === "Technical"
      ? Database
      : item.category === "Projects"
        ? Code2
        : Briefcase;

  return (
    <article className="career-card">
      <div className="career-card-heading">
        <div className="experience-role-heading">
          <div className="career-icon-box">
            <Icon size={28} strokeWidth={1.5} />
          </div>

          <div>
            <p className="career-eyebrow">
              {item.category} experience
            </p>

            <h3>{item.role}</h3>

            {item.company && (
              <p className="career-institution">
                {item.company}
              </p>
            )}
          </div>
        </div>

        <span className="career-status">
          {item.category}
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

      <h4>Key responsibilities</h4>

      <div className="career-check-list">
        {item.responsibilities.map((responsibility) => (
          <div key={responsibility}>
            <CheckCircle size={18} />
            <span>{responsibility}</span>
          </div>
        ))}
      </div>

      <h4>Skills developed</h4>

      <div className="career-tags">
        {item.skills.map((skill) => (
          <span key={skill}>{skill}</span>
        ))}
      </div>

      {item.category === "Projects" && (
        <Link
          to="/projects"
          className="career-text-link"
        >
          Explore engineering projects
          <ArrowUpRight size={17} />
        </Link>
      )}
    </article>
  );
}
