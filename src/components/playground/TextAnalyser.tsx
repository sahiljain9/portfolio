import { useState } from "react";

export default function TextAnalyser() {
  const [text, setText] = useState(
    "Artificial intelligence transforms data into meaningful insights."
  );

  const tokens = text.toLowerCase().match(/[\p{L}\p{N}]+/gu) || [];

  const frequency = new Map<string, number>();

  tokens.forEach((token) => {
    frequency.set(token, (frequency.get(token) || 0) + 1);
  });

  const topTokens = [...frequency.entries()]
    .sort((a, b) => b[1] - a[1])
    .slice(0, 10);

  return (
    <div className="playground-panel">
      <h3>Text Analysis Engine</h3>

      <p className="career-description">
        Explore tokenisation, word frequency and basic text statistics.
      </p>

      <textarea
        className="module-input module-textarea"
        aria-label="Text to analyse"
        value={text}
        maxLength={20000}
        onChange={(event) => setText(event.target.value)}
      />

      <div className="module-stats">
        {[
          ["Words", text.trim() ? text.trim().split(/\s+/).length : 0],
          ["Characters", text.length],
          ["Unique tokens", frequency.size],
        ].map(([label, value]) => (
          <div className="module-stat" key={label}>
            <strong>{value}</strong>
            <span>{label}</span>
          </div>
        ))}
      </div>

      <h4>Most frequent tokens</h4>

      <div className="token-list">
        {topTokens.map(([token, count]) => (
          <div className="token-row" key={token}>
            <span>{token}</span>

            <div className="token-track">
              <div
                style={{
                  width: (count / topTokens[0][1] * 100) + "%",
                }}
              />
            </div>

            <strong>{count}</strong>
          </div>
        ))}
      </div>

      <p className="module-count">
        Local text processing. No AI API or external transmission.
      </p>
    </div>
  );
}
