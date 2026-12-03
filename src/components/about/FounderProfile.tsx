import { ArrowUpRight, Download, Code2 } from "lucide-react";
import { Link } from "react-router-dom";
import { founder } from "../../data/founder";

import "../../styles/founder.css";

export default function FounderProfile() {
  return (
    <section className="founder-section">
      <div className="founder-card">

        <div className="founder-photo">
          <img
            src={founder.photo}
            alt="Professional portrait of Sahil Sanjay Jain"
            loading="lazy"
          />

          <div className="founder-photo-caption">
            <span>FOUNDER & DEVELOPER</span>
            <strong>{founder.company}</strong>
          </div>
        </div>

        <div className="founder-content">

          <p className="career-eyebrow">
            Meet the founder
          </p>

          <h2>{founder.name}</h2>

          <p className="founder-role">
            Founder of Fake Office
          </p>

          <p className="founder-description">
            {founder.description}
          </p>

          <div className="founder-mission">
            <span>MY MISSION</span>
            <p>{founder.mission}</p>
          </div>

          <div className="founder-tags">
            {founder.expertise.map((skill) => (
              <span key={skill}>{skill}</span>
            ))}
          </div>

          <div className="founder-actions">

            <a
              className="founder-primary"
              href={founder.website}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Code2 size={18} />
              Explore Fake Office
              <ArrowUpRight size={17} />
            </a>

            <Link
              to="/resume"
              className="founder-secondary"
            >
              View Resume
            </Link>

            <a
              href={founder.resume}
              download
              className="founder-secondary"
            >
              <Download size={17} />
              Download CV
            </a>

          </div>
        </div>
      </div>
    </section>
  );
}
