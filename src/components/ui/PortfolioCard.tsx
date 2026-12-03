import type { ReactNode } from "react";

interface Props {
  title: string;
  description: string;
  icon?: ReactNode;
  status?: string;
  tags?: string[];
  children?: ReactNode;
}

export default function PortfolioCard({
  title,
  description,
  icon,
  status,
  tags = [],
  children,
}: Props) {
  return (
    <article className="module-card">
      <div className="module-card-top">
        {icon && (
          <div className="career-icon-box">{icon}</div>
        )}

        {status && (
          <span className="career-status">{status}</span>
        )}
      </div>

      <h3>{title}</h3>

      <p className="career-description">
        {description}
      </p>

      {tags.length > 0 && (
        <div className="career-tags">
          {tags.map((tag) => (
            <span key={tag}>{tag}</span>
          ))}
        </div>
      )}

      {children && (
        <div className="module-card-actions">
          {children}
        </div>
      )}
    </article>
  );
}
