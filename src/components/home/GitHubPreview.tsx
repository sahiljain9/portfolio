import { Code2, ArrowUpRight } from "lucide-react";
import Reveal from "./Reveal";

export default function GitHubPreview() {
  return (
    <section className="premium-section">
      <Reveal>
        <div className="premium-github-card">
          <div>
            <p className="premium-eyebrow">
              05 — Open source and development
            </p>

            <h2>Built with curiosity.</h2>

            <p>
              Explore my repositories, engineering experiments,
              source code and ongoing development projects.
            </p>

            <a
              className="premium-button"
              href="https://github.com/sahiljain9"
              target="_blank"
              rel="noopener noreferrer"
            >
              Visit GitHub <ArrowUpRight size={18} />
            </a>
          </div>

          <div className="premium-github-icon">
            <Code2 size={100} strokeWidth={0.9} />
          </div>
        </div>
      </Reveal>
    </section>
  );
}
