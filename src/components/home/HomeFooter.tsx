import { Link } from "react-router-dom";
import { ArrowUp, ArrowUpRight } from "lucide-react";

export default function HomeFooter() {
  return (
    <footer className="premium-footer">
      <div className="premium-footer-top">
        <div>
          <Link to="/" className="premium-footer-logo">
            SJ<span>.</span>
          </Link>

          <p>Think. Build. Evolve.</p>
          <p>Artificial Intelligence & Software Engineering</p>
        </div>

        <div className="premium-footer-links">
          <Link to="/about">About</Link>
          <Link to="/projects">Projects</Link>
          <Link to="/research">Research</Link>
          <Link to="/contact">Contact</Link>

          <a
            href="https://github.com/sahiljain9"
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub <ArrowUpRight size={14} />
          </a>
        </div>

        <button
          className="premium-back-top"
          aria-label="Back to top"
          onClick={() =>
            window.scrollTo({
              top: 0,
              behavior: window.matchMedia(
                "(prefers-reduced-motion: reduce)"
              ).matches ? "auto" : "smooth",
            })
          }
        >
          <ArrowUp size={20} />
        </button>
      </div>

      <div className="premium-footer-bottom">
        <p>
          © {new Date().getFullYear()} Sahil Sanjay Jain.
          All rights reserved.
        </p>

        <p>Designed & engineered with purpose.</p>
      </div>
    </footer>
  );
}
