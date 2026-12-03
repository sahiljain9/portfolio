import type { ReactNode } from "react";
import CareerPageHero from "./CareerPageHero";
import HomeFooter from "../home/HomeFooter";

import "../../styles/career.css";
import "../../styles/portfolio-modules.css";

interface Props {
  eyebrow: string;
  title: string;
  accent: string;
  description: string;
  children: ReactNode;
}

export default function PortfolioPage({
  eyebrow,
  title,
  accent,
  description,
  children,
}: Props) {
  return (
    <>
      <main className="career-page extended-page">
        <CareerPageHero
          eyebrow={eyebrow}
          title={title}
          accent={accent}
          description={description}
        />

        <div className="career-container">
          {children}
        </div>
      </main>

      <HomeFooter />
    </>
  );
}
