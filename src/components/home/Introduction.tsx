import { Link } from "react-router-dom";

const areas = [
  {
    number: "01",
    title: "Artificial Intelligence",
    description: "Machine learning, deep learning and intelligent systems.",
    path: "/research",
  },
  {
    number: "02",
    title: "Software Engineering",
    description: "Modern applications, backend systems and reliable software.",
    path: "/projects",
  },
  {
    number: "03",
    title: "Data Engineering",
    description: "Databases, data validation and structured information systems.",
    path: "/skills",
  },
];

export default function Introduction() {
  return (
    <section className="introduction" id="introduction">

      <p className="section-eyebrow">WHAT I DO</p>

      <h2>
        Engineering ideas.
        <br />
        <span>Creating impact.</span>
      </h2>

      <div className="intro-grid">
        {areas.map((area) => (
          <Link
            key={area.number}
            to={area.path}
            className="intro-card"
          >
            <span className="intro-number">{area.number}</span>
            <h3>{area.title}</h3>
            <p>{area.description}</p>
            <span className="intro-arrow">↗</span>
          </Link>
        ))}
      </div>

    </section>
  );
}
