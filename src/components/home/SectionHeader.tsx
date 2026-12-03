interface SectionHeaderProps {
  number: string;
  eyebrow: string;
  title: string;
  highlight?: string;
  description?: string;
}

export default function SectionHeader({
  number,
  eyebrow,
  title,
  highlight,
  description,
}: SectionHeaderProps) {
  return (
    <header className="premium-section-header">
      <p className="premium-eyebrow">
        {number} — {eyebrow}
      </p>

      <h2>
        {title}{" "}
        {highlight && <span>{highlight}</span>}
      </h2>

      {description && <p>{description}</p>}
    </header>
  );
}
