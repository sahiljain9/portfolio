import { useState } from "react";
import { FileText, Database, Code2 } from "lucide-react";

import TextAnalyser from "./TextAnalyser";
import DatabaseDemo from "./DatabaseDemo";
import JsonValidator from "./JsonValidator";

const tools = [
  { id: "text", name: "Text analyser", icon: FileText },
  { id: "database", name: "Database concepts", icon: Database },
  { id: "json", name: "JSON validator", icon: Code2 },
];

export default function PlaygroundWorkspace() {
  const [active, setActive] = useState("text");

  return (
    <section className="career-section">
      <div className="playground-workspace">
        <aside className="playground-sidebar">
          <p className="career-eyebrow">Developer tools</p>

          {tools.map((tool) => {
            const Icon = tool.icon;

            return (
              <button
                key={tool.id}
                aria-pressed={active === tool.id}
                className={active === tool.id ? "active" : ""}
                onClick={() => setActive(tool.id)}
              >
                <Icon size={20} />
                {tool.name}
              </button>
            );
          })}
        </aside>

        <div className="playground-content">
          {active === "text" && <TextAnalyser />}
          {active === "database" && <DatabaseDemo />}
          {active === "json" && <JsonValidator />}
        </div>
      </div>
    </section>
  );
}
