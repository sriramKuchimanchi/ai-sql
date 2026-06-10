import React from "react";
import "./ExplanationPanel.css";

export default function ExplanationPanel({ text }) {
  if (!text) return (
    <div className="exp-empty">No explanation available.</div>
  );

  return (
    <div className="exp-card">
      <div className="exp-header">
        <div className="exp-orb">💡</div>
        <div>
          <div className="exp-title">Query Explanation</div>
          <div className="exp-sub">Plain-English breakdown of your SQL</div>
        </div>
      </div>

      <div className="exp-body">
        <div className="exp-quote">"</div>
        <p className="exp-text">{text}</p>
      </div>

      <div className="exp-footer">
        <div className="exp-tag">
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="12" cy="12" r="10"/>
            <path d="M12 8v4M12 16h.01"/>
          </svg>
          Powered by Groq LLaMA 3 · 70B
        </div>
      </div>
    </div>
  );
}
