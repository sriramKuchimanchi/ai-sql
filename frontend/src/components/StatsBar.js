import React from "react";
import "./StatsBar.css";

export default function StatsBar({ result }) {
  const stats = [
    {
      label: "Rows Returned",
      value: result.rowCount ?? "—",
      icon: "📊",
      color: "emerald",
    },
    {
      label: "Columns",
      value: result.columns?.length ?? "—",
      icon: "📋",
      color: "primary",
    },
    {
      label: "Status",
      value: result.queryError ? "Error" : "Success",
      icon: result.queryError ? "⚠" : "✓",
      color: result.queryError ? "rose" : "emerald",
    },
    {
      label: "Engine",
      value: "LLaMA 3",
      icon: "🤖",
      color: "violet",
    },
  ];

  return (
    <div className="stats-bar">
      {stats.map((s, i) => (
        <div key={i} className={`stat-item stat-${s.color}`}>
          <span className="stat-icon">{s.icon}</span>
          <div>
            <div className="stat-value">{s.value}</div>
            <div className="stat-label">{s.label}</div>
          </div>
        </div>
      ))}
    </div>
  );
}
