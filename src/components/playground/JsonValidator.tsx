import { useState } from "react";

export default function JsonValidator() {
  const [input, setInput] = useState(
    JSON.stringify({
      project: "Portfolio",
      status: "active",
      technologies: ["React", "TypeScript"],
    }, null, 2)
  );

  const [result, setResult] = useState("");
  const [valid, setValid] = useState<boolean | null>(null);

  function validate(format = false) {
    try {
      const parsed = JSON.parse(input);

      setValid(true);
      setResult("Valid JSON. Parsing completed successfully.");

      if (format) {
        setInput(JSON.stringify(parsed, null, 2));
      }
    } catch (error) {
      setValid(false);
      setResult(
        error instanceof Error ? error.message : "Invalid JSON"
      );
    }
  }

  return (
    <div className="playground-panel">
      <h3>JSON Validation Tool</h3>

      <p className="career-description">
        Validate and format structured JSON data directly in your browser.
      </p>

      <textarea
        className="module-input module-textarea json-editor"
        aria-label="JSON input"
        value={input}
        maxLength={50000}
        spellCheck={false}
        onChange={(event) => {
          setInput(event.target.value);
          setValid(null);
          setResult("");
        }}
      />

      <div className="career-actions">
        <button
          className="career-primary-button"
          onClick={() => validate()}
        >
          Validate JSON
        </button>

        <button
          className="career-secondary-button"
          onClick={() => validate(true)}
        >
          Format JSON
        </button>

        <button
          className="career-secondary-button"
          onClick={() => {
            setInput("");
            setResult("");
            setValid(null);
          }}
        >
          Clear
        </button>
      </div>

      {result && (
        <div
          role="status"
          className={
            valid ? "validation-result valid" : "validation-result invalid"
          }
        >
          <strong>{valid ? "Validation passed" : "Validation failed"}</strong>
          <p>{result}</p>
        </div>
      )}
    </div>
  );
}
