import { Award, ArrowUpRight } from "lucide-react";
import { certifications } from "../../data/certifications";
import PortfolioCard from "../ui/PortfolioCard";

export default function CertificationGrid() {
  return (
    <section className="career-section">
      <h2 className="career-section-title">
        Professional credentials.
      </h2>

      {certifications.length === 0 ? (
        <div className="module-empty">
          <Award size={60} strokeWidth={1} />
          <h3>Credential collection</h3>
          <p>
            Verified certificates and professional credentials
            will be added to this collection.
          </p>
        </div>
      ) : (
        <div className="module-grid">
          {certifications.map((item) => (
            <PortfolioCard
              key={item.id}
              title={item.title}
              description={item.issuer + " · " + item.date}
              icon={<Award size={30} />}
            >
              {item.credentialUrl && (
                <a
                  className="career-text-link"
                  href={item.credentialUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Verify credential <ArrowUpRight size={17} />
                </a>
              )}

              {item.document && (
                <a
                  className="career-text-link"
                  href={import.meta.env.BASE_URL + item.document}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  View certificate
                </a>
              )}
            </PortfolioCard>
          ))}
        </div>
      )}
    </section>
  );
}
