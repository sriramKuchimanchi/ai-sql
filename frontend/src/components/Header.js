import React, { useState, useEffect } from "react";
import "./Header.css";

export default function Header({ onSchemaToggle, schemaOpen }) {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const id = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(id);
  }, []);

  const pad = (n) => String(n).padStart(2, "0");
  const timeStr = `${pad(time.getHours())}:${pad(time.getMinutes())}:${pad(time.getSeconds())}`;

  return (
    <header className="header">
      <div className="header-inner">
        {/* Logo */}
        <div className="header-logo">
          <div className="logo-icon">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
              <path d="M12 2L2 7l10 5 10-5-10-5z" stroke="url(#g1)" strokeWidth="1.5" strokeLinejoin="round"/>
              <path d="M2 17l10 5 10-5" stroke="url(#g1)" strokeWidth="1.5" strokeLinejoin="round"/>
              <path d="M2 12l10 5 10-5" stroke="url(#g2)" strokeWidth="1.5" strokeLinejoin="round"/>
              <defs>
                <linearGradient id="g1" x1="2" y1="2" x2="22" y2="22" gradientUnits="userSpaceOnUse">
                  <stop stopColor="#38bdf8"/>
                  <stop offset="1" stopColor="#a78bfa"/>
                </linearGradient>
                <linearGradient id="g2" x1="2" y1="2" x2="22" y2="22" gradientUnits="userSpaceOnUse">
                  <stop stopColor="#38bdf8" stopOpacity="0.6"/>
                  <stop offset="1" stopColor="#a78bfa" stopOpacity="0.6"/>
                </linearGradient>
              </defs>
            </svg>
          </div>
          <div>
            <div className="logo-name">QueryMind</div>
            <div className="logo-sub">AI SQL Generator</div>
          </div>
        </div>

        {/* Center nav */}
        <nav className="header-nav">
          <div className="nav-pill">
            <span className="nav-dot active"></span>
            <span>Groq LLaMA 3 · 70B</span>
          </div>
         
        </nav>

        {/* Right controls */}
        <div className="header-right">
          <span className="header-clock">{timeStr}</span>
          <button
            className={`schema-btn ${schemaOpen ? "active" : ""}`}
            onClick={onSchemaToggle}
            title="Toggle schema viewer"
          >
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <rect x="2" y="3" width="20" height="14" rx="2"/>
              <path d="M8 21h8M12 17v4"/>
              <path d="M7 8h10M7 12h6"/>
            </svg>
            Schema
          </button>
          <div className="header-badge">Student Edition</div>
        </div>
      </div>
    </header>
  );
}
