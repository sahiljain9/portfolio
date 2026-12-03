import { Link } from "react-router-dom";
import {
  ArrowUpRight,
  MapPin,
  Code2,
  Download,
} from "lucide-react";

import { profile } from "../../data/profile";
import Reveal from "../home/Reveal";

export default function AboutHero() {
  return (
    <section className="about-container about-hero">
      <Reveal>
        <p className="about-eyebrow">
          01 — Get to know me
        </p>

        <h1>
          Behind
          <br />
          <span>the code.</span>
        </h1>

        <h2>{profile.name}</h2>

        <p className="about-headline">
          {profile.headline}
        </p>

        <p className="about-description">
          {profile.introduction}
        </p>

        <div className="about-location">
          <MapPin size={17} />
          Based in {profile.location}
        </div>

        <div className="about-actions">
          <Link
            to="/projects"
            className="about-primary-button"
          >
            Explore my work
            <ArrowUpRight size={17} />
          </Link>

          <a
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
            className="about-secondary-button"
          >
            <Code2 size={17} />
            GitHub
          </a>

          {profile.resume && (
            <a
              href={import.meta.env.BASE_URL + profile.resume}
              download
              className="about-secondary-button"
            >
              <Download size={17} />
              Download CV
            </a>
          )}

          {profile.linkedin && (
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="about-secondary-button"
            >
              LinkedIn
              <ArrowUpRight size={17} />
            </a>
          )}
        </div>
      </Reveal>

      <Reveal delay={0.15}>
        <div className="about-portrait">
          <div className="about-portrait-ring ring-outer" />
          <div className="about-portrait-ring ring-inner" />

          {profile.photo ? (
            <img
              src={import.meta.env.BASE_URL + profile.photo}
              alt={profile.name}
              className="about-profile-image"
            />
          ) : (
            <div className="about-monogram">
              SJ<span>.</span>
            </div>
          )}

          <span className="about-portrait-label">
            PERSONAL PORTFOLIO
          </span>

          <div className="about-portrait-caption">
            <strong>{profile.name}</strong>
            <small>{profile.tagline}</small>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
