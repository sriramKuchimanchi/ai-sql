import React, { useEffect, useState } from "react";
import "./EmptyState.css";

const TYPING_QUERIES = [
  "Show all students with GPA above 3.5…",
  "Count enrollments per course…",
  "Find top 5 students by GPA…",
  "List students in Computer Science…",
  "Show average GPA by department…",
];

export default function EmptyState({ loading }) {
  const [idx, setIdx] = useState(0);
  const [shown, setShown] = useState("");

  useEffect(() => {
    let charIdx = 0;
    const target = TYPING_QUERIES[idx];
    const iv = setInterval(() => {
      charIdx++;
      setShown(target.slice(0, charIdx));
      if (charIdx >= target.length) {
        clearInterval(iv);
        setTimeout(() => {
          setIdx(i => (i + 1) % TYPING_QUERIES.length);
          setShown("");
        }, 1800);
      }
    }, 45);
    return () => clearInterval(iv);
  }, [idx]);

  if (loading) {
    return (
      <div className="empty-state">
        <div className="loading-orb">
          <div className="loading-ring r1"></div>
          <div className="loading-ring r2"></div>
          <div className="loading-ring r3"></div>
          <div className="loading-core">🤖</div>
        </div>
        <div className="loading-title">Generating SQL…</div>
        <div className="loading-steps">
          <div className="step active">Sending to Groq LLaMA 3</div>
          <div className="step">Validating query</div>
          <div className="step">Executing on PostgreSQL</div>
          <div className="step">Generating explanation</div>
        </div>
      </div>
    );
  }

  return (
    <div className="empty-state">
      <div className="empty-hero">
        <div className="hero-glow"></div>
        <div className="hero-icon animate-float">🎓</div>
      </div>

      <div className="empty-title">QueryMind</div>
      <div className="empty-subtitle">
        Ask your student database anything in plain English.
        <br />No SQL knowledge required.
      </div>

      <div className="typing-demo">
        <span className="prompt-label">›</span>
        <span className="typing-text">{shown}</span>
        <span className="cursor">|</span>
      </div>

      <div className="feature-grid">
        {[
          { icon: "🔍", title: "Natural Language", desc: "Ask in plain English" },
          { icon: "⚡", title: "Instant Results", desc: "Powered by Groq AI" },
          { icon: "💡", title: "Auto Explain", desc: "Understand every query" },
          { icon: "📊", title: "Export Data", desc: "Download as CSV" },
        ].map((f, i) => (
          <div key={i} className="feature-chip">
            <span>{f.icon}</span>
            <div>
              <div className="fc-title">{f.title}</div>
              <div className="fc-desc">{f.desc}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
