import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import {
  X,
  ArrowUpRight,
  CheckCircle,
  Code2,
} from "lucide-react";

import type { Skill } from "../../data/skills";
import { projects } from "../../data/projects";
import SkillIcon from "./SkillIcon";

interface SkillDetailsProps {
  skill: Skill;
  onClose: () => void;
}

export default function SkillDetails({
  skill,
  onClose,
}: SkillDetailsProps) {
  const dialogRef =
    useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    const previousFocus =
      document.activeElement as HTMLElement | null;

    if (dialog && !dialog.open) {
      dialog.showModal();
    }

    return () => {
      if (dialog?.open) {
        dialog.close();
      }

      if (previousFocus?.isConnected) {
        previousFocus.focus();
      }
    };
  }, []);

  const relatedProjects = projects.filter(
    (project) => skill.projects.includes(project.id)
  );

  return (
    <dialog
      ref={dialogRef}
      className="skill-dialog"
      aria-labelledby="skill-dialog-title"
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <div className="skill-dialog-content">
        <div className="skill-dialog-top">
          <SkillIcon skill={skill} size={45} />

          <button
            type="button"
            className="skill-dialog-close"
            aria-label="Close skill details"
            onClick={onClose}
          >
            <X size={23} />
          </button>
        </div>

        <p className="career-eyebrow">
          {skill.category}
        </p>

        <h2 id="skill-dialog-title">
          {skill.name}
        </h2>

        <p className="career-description">
          {skill.description}
        </p>

        <div className="skill-dialog-section">
          <h3>Technical applications</h3>

          <div className="skill-applications">
            {skill.applications.map((application) => (
              <div key={application}>
                <CheckCircle size={18} />
                <span>{application}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="skill-dialog-section">
          <h3>Related projects</h3>

          {relatedProjects.length > 0 ? (
            <div className="skill-related-projects">
              {relatedProjects.map((project) => (
                <Link
                  key={project.id}
                  to={"/projects/" + project.id}
                  onClick={onClose}
                  className="skill-project-link"
                >
                  <Code2 size={21} />

                  <div>
                    <strong>{project.title}</strong>
                    <span>{project.status}</span>
                  </div>

                  <ArrowUpRight size={18} />
                </Link>
              ))}
            </div>
          ) : (
            <p className="career-description">
              Developed through coursework, learning
              and portfolio practice. A dedicated case
              study is not currently listed.
            </p>
          )}
        </div>
      </div>
    </dialog>
  );
}
