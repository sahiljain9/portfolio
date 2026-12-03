import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import Reveal from "../home/Reveal";

export default function CareerCTA({
  educationPage = false,
}: {
  educationPage?: boolean;
}) {
  return (
    <section className="career-cta">
      <Reveal>
        <p className="career-eyebrow">
          Continue exploring
        </p>

        <h2>
          {educationPage
            ? "From learning to doing."
            : "Ready for the next challenge."}
        </h2>

        <p>
          {educationPage
            ? "Explore how academic knowledge translates into practical engineering experience."
            : "Explore my technical projects and practical engineering work."}
        </p>

        <div className="career-actions">
          <Link
            to={educationPage ? "/experience" : "/projects"}
            className="career-primary-button"
          >
            {educationPage
              ? "Professional experience"
              : "View projects"}
            <ArrowUpRight size={17} />
          </Link>

          <Link
            to={educationPage ? "/projects" : "/contact"}
            className="career-secondary-button"
          >
            {educationPage
              ? "Academic projects"
              : "Let's connect"}
            <ArrowUpRight size={17} />
          </Link>
        </div>
      </Reveal>
    </section>
  );
}
