import { useState } from "react";
import { MessageSquare, Brain, ArrowDown } from "lucide-react";
import { conversationExamples } from "../../data/research";

export default function ConversationDemo() {
  const [selected, setSelected] = useState("condemn");

  const example = conversationExamples.find(
    (item) => item.id === selected
  ) ?? conversationExamples[0];

  return (
    <section className="career-section">
      <p className="career-eyebrow">
        Interactive research concept
      </p>

      <h2 className="career-section-title">
        Context changes meaning.
      </h2>

      <div className="research-demo">
        <div className="research-demo-controls">
          <div className="research-message">
            <MessageSquare size={22} />
            <div>
              <span>Original comment</span>
              <p>
                [Hateful statement targeting a community]
              </p>
            </div>
          </div>

          <div
            className="research-demo-arrow"
            aria-hidden="true"
          >
            <ArrowDown size={22} />
          </div>

          <p className="career-eyebrow">
            Select a reply type
          </p>

          <div
            className="research-demo-options"
            role="group"
            aria-label="Conversation examples"
          >
            {conversationExamples.map((item) => (
              <button
                type="button"
                key={item.id}
                aria-pressed={selected === item.id}
                className={
                  selected === item.id
                    ? "research-option active"
                    : "research-option"
                }
                onClick={() => setSelected(item.id)}
              >
                {item.label}
              </button>
            ))}
          </div>

          <div className="research-message">
            <MessageSquare size={22} />
            <div>
              <span>Reply</span>
              <p>{example.reply}</p>
            </div>
          </div>
        </div>

        <div
          className="research-demo-output"
          aria-live="polite"
        >
          <div className="career-icon-box">
            <Brain size={35} strokeWidth={1.5} />
          </div>

          <p className="career-eyebrow">
            Illustrative classification
          </p>

          <h3>{example.label}</h3>

          <p className="career-description">
            {example.explanation}
          </p>

          <div className="research-demo-notice">
            Educational demonstration using predefined
            examples. Not a live trained-model prediction.
          </div>
        </div>
      </div>
    </section>
  );
}
