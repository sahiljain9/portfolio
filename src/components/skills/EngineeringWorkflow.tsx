import {
  Brain,
  Code2,
  Database,
  ShieldCheck,
  GitBranch,
  ArrowRight,
} from "lucide-react";

import Reveal from "../home/Reveal";

const workflow = [
  {
    title: "Analyse",
    description: "Understand requirements and problems.",
    icon: Brain,
  },
  {
    title: "Develop",
    description: "Build modular software solutions.",
    icon: Code2,
  },
  {
    title: "Integrate",
    description: "Connect APIs and data systems.",
    icon: Database,
  },
  {
    title: "Validate",
    description: "Test functionality and reliability.",
    icon: ShieldCheck,
  },
  {
    title: "Deliver",
    description: "Version, document and automate.",
    icon: GitBranch,
  },
];

export default function EngineeringWorkflow() {
  return (
    <section className="career-section">
      <Reveal>
        <p className="career-eyebrow">
          Engineering approach
        </p>

        <h2 className="career-section-title">
          From idea to implementation.
        </h2>

        <div className="skills-workflow">
          {workflow.map((step, index) => {
            const Icon = step.icon;

            return (
              <div
                className="workflow-item"
                key={step.title}
              >
                <div className="workflow-icon">
                  <Icon size={30} strokeWidth={1.5} />
                </div>

                <span className="workflow-number">
                  STEP {String(index + 1).padStart(2, "0")}
                </span>

                <h3>{step.title}</h3>
                <p>{step.description}</p>

                {index < workflow.length - 1 && (
                  <ArrowRight
                    className="workflow-arrow"
                    size={20}
                  />
                )}
              </div>
            );
          })}
        </div>
      </Reveal>
    </section>
  );
}
