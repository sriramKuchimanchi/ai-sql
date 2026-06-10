import React from "react";
import "./OptimizationPanel.css";

const ICONS = ["⚡", "🎯", "🔧", "📈", "🚀"];
const COLORS = [
  { bg: "rgba(56,189,248,0.06)", border: "rgba(56,189,248,0.2)", text: "#38bdf8" },
  { bg: "rgba(52,211,153,0.06)", border: "rgba(52,211,153,0.2)", text: "#34d399" },
  { bg: "rgba(251,191,36,0.06)", border: "rgba(251,191,36,0.2)", text: "#fbbf24" },
  { bg: "rgba(167,139,250,0.06)", border: "rgba(167,139,250,0.2)", text: "#a78bfa" },
  { bg: "rgba(251,113,133,0.06)", border: "rgba(251,113,133,0.2)", text: "#fb7185" },
];

export default function OptimizationPanel({ suggestions = [] }) {
  if (!suggestions || suggestions.length === 0) {
    return <div className="opt-empty">No optimization suggestions available.</div>;
  }

  return (
    <div className="opt-card">
      <div className="opt-header">
        <div className="opt-title-row">
          <span className="opt-bolt">⚡</span>
          <div>
            <div className="opt-title">Optimization Suggestions</div>
            <div className="opt-sub">AI-powered performance recommendations</div>
          </div>
        </div>
        <div className="opt-badge">{suggestions.length} tips</div>
      </div>

      <div className="opt-list">
        {suggestions.map((s, i) => {
          const c = COLORS[i % COLORS.length];
          return (
            <div
              key={i}
              className="opt-item"
              style={{ background: c.bg, borderColor: c.border }}
            >
              <div className="opt-num" style={{ color: c.text, borderColor: c.border }}>
                {i + 1}
              </div>
              <div className="opt-icon">{ICONS[i % ICONS.length]}</div>
              <p className="opt-text">{s}</p>
            </div>
          );
        })}
      </div>

      <div className="opt-footer">
        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/>
        </svg>
        Suggestions are AI-generated. Always test changes in a staging environment.
      </div>
    </div>
  );
}
