import LiveProjectLink from "../projects/LiveProjectLink";
import { Download, Printer } from "lucide-react";

import { portfolioConfig } from "../../data/portfolioConfig";
import { education } from "../../data/education";
import { experience } from "../../data/experience";

export default function ResumeDocument() {
  return (
    <section className="career-section">
      <div className="resume-toolbar">
        <p className="career-eyebrow">Professional resume</p>

        <div className="career-actions">
          {portfolioConfig.resumeFile && (
            <a
              className="career-primary-button"
              href={import.meta.env.BASE_URL + portfolioConfig.resumeFile}
              download
            >
              <Download size={18} /> Download CV
            </a>
          )}

          <button
            className="career-secondary-button"
            onClick={() => window.print()}
          >
            <Printer size={18} /> Print / Save PDF
          </button>
        </div>
      </div>

      <article className="resume-document">
        <header className="resume-header">
          <h2>{portfolioConfig.name}</h2>
          <p>{portfolioConfig.headline}</p>
          <span>{portfolioConfig.location}</span>

          <a href={portfolioConfig.github}>
            github.com/{portfolioConfig.githubUsername}
          </a>

          {portfolioConfig.email && (
            <a href={"mailto:" + portfolioConfig.email}>
              {portfolioConfig.email}
            </a>
          )}
        </header>

        <section>
          <h3>Professional Profile</h3>

          <p>
            Artificial intelligence and software engineering
            postgraduate with practical experience in
            machine learning, backend development, relational
            databases and automated software validation.
            Interested in building reliable, maintainable
            and data-driven applications.
          </p>
        </section>

        <section>
          <h3>Technical Skills</h3>

          <p>
            Python, SQL, JavaScript, TypeScript, React,
            Next.js, FastAPI, PostgreSQL, Machine Learning,
            NLP, Git, GitHub Actions, API Testing and
            Automated Testing.
          </p>
        </section>

        <section>
          <h3>Education</h3>

          {education.map((item) => (
            <div className="resume-entry" key={item.id}>
              <h4>{item.degree}</h4>
              <p>{[item.institution, item.location].filter(Boolean).join(" · ")}</p>
              {item.period && <p>{item.period}</p>}
            </div>
          ))}
        </section>

        <section>
          <h3>Technical & Professional Experience</h3>

          {experience.map((item) => (
            <div className="resume-entry" key={item.id}>
              <h4>{item.role}</h4>
              <p>{[item.company, item.period].filter(Boolean).join(" · ")}</p>

              <ul>
                {item.responsibilities.slice(0, 4).map((text) => (
                  <li key={text}>{text}</li>
                ))}
              </ul>
            </div>
          ))}
        </section>

        <section>
          <h3>Selected Engineering Projects</h3>

          <div className="resume-entry">
            <h4>Fake Office</h4>
<LiveProjectLink projectId="fake-office" />
            <p>
              Full-stack engineering learning platform using
              Next.js, FastAPI and PostgreSQL.
            </p>
          </div>

          <div className="resume-entry">
            <h4>Enterprise Database Engineering</h4>
<LiveProjectLink projectId="database-engineering" />
            <p>
              PostgreSQL relational database project with
              automated SQL validation and CI/CD workflows.
            </p>
          </div>

          <div className="resume-entry">
            <h4>Universal AI Dubbing Engine</h4>
            <p>
              Backend prototype for media processing and
              automatic speech transcription.
            </p>
          </div>

          <div className="resume-entry">
            <h4>Arihant Agro</h4>
<LiveProjectLink projectId="arihant-agro" />
            <p>
              Web application using React and Supabase
              for product and order management.
            </p>
          </div>
        </section>

        <section>
          <h3>Applied Research</h3>
          <h4>Conversation-Aware Hate Speech Detection</h4>

          <p>
            Ongoing MSc research investigating contextual
            information in language classification.
          </p>
        </section>
      </article>
    </section>
  );
}
