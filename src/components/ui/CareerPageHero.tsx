import Reveal from "../home/Reveal";

interface CareerPageHeroProps {
  eyebrow: string;
  title: string;
  accent: string;
  description: string;
}

export default function CareerPageHero({
  eyebrow,
  title,
  accent,
  description,
}: CareerPageHeroProps) {
  return (
    <section className="career-hero">
      <Reveal>
        <p className="career-eyebrow">{eyebrow}</p>

        <h1>
          {title}
          <span> {accent}</span>
        </h1>

        <p className="career-hero-description">
          {description}
        </p>
      </Reveal>
    </section>
  );
}
