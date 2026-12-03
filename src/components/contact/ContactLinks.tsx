import { Code2, Mail, Briefcase, MapPin, ArrowUpRight } from "lucide-react";
import { portfolioConfig } from "../../data/portfolioConfig";

export default function ContactLinks() {
  return (
    <div className="contact-links">
      <article className="module-card">
        <div className="career-icon-box"><Code2 size={28} /></div>
        <h3>GitHub</h3>
        <p className="career-description">
          Explore my repositories and technical projects.
        </p>

        <a
          className="career-text-link"
          href={portfolioConfig.github}
          target="_blank"
          rel="noopener noreferrer"
        >
          Visit GitHub <ArrowUpRight size={17} />
        </a>
      </article>

      {portfolioConfig.linkedin && (
        <article className="module-card">
          <div className="career-icon-box"><Briefcase size={28} /></div>
          <h3>LinkedIn</h3>

          <a
            className="career-text-link"
            href={portfolioConfig.linkedin}
            target="_blank"
            rel="noopener noreferrer"
          >
            Connect professionally <ArrowUpRight size={17} />
          </a>
        </article>
      )}

      {portfolioConfig.email && (
        <article className="module-card">
          <div className="career-icon-box"><Mail size={28} /></div>
          <h3>Email</h3>
          <a href={"mailto:" + portfolioConfig.email}>
            {portfolioConfig.email}
          </a>
        </article>
      )}

      <article className="module-card">
        <div className="career-icon-box"><MapPin size={28} /></div>
        <h3>Based in Ireland</h3>

        <p className="career-description">
          Interested in AI, software engineering, data
          and quality assurance opportunities.
        </p>
      </article>
    </div>
  );
}
