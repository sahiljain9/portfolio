import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import Reveal from "./Reveal";

export default function ContactPreview() {
  return (
    <section className="premium-contact-section">
      <Reveal>
        <p className="premium-eyebrow">
          06 — Let's connect
        </p>

        <h2>
          Let's build
          <br />
          <span>something meaningful.</span>
        </h2>

        <p>
          Interested in artificial intelligence, software
          engineering or new professional opportunities?
          Let's connect.
        </p>

        <Link to="/contact" className="premium-button">
          Get in touch <ArrowUpRight size={18} />
        </Link>
      </Reveal>
    </section>
  );
}
