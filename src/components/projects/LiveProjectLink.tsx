import { Globe, ArrowUpRight } from "lucide-react";
import { projects } from "../../data/projects";
import "../../styles/live-projects.css";

export default function LiveProjectLink({
  projectId,
}: {
  projectId: string;
}) {
  const project = projects.find(
    (item) => item.id === projectId
  );

  if (!project?.demo) return null;

  return (
    <a
      href={project.demo}
      target="_blank"
      rel="noopener noreferrer"
      className="live-project-button"
    >
      <Globe size={17} />
      Live Demo
      <ArrowUpRight size={16} />
    </a>
  );
}
