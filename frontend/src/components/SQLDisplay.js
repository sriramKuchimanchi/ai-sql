import React, { useState } from "react";
import axios from "axios";
import toast from "react-hot-toast";
import "./SQLDisplay.css";

export default function SQLDisplay({ sql, onExecute, setLoading }) {
  const [editing, setEditing] = useState(false);
  const [editedSQL, setEditedSQL] = useState(sql);
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(sql);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleRerun = async () => {
    const target = editing ? editedSQL : sql;
    setLoading(true);
    try {
      const { data } = await axios.post("/api/execute", { sql: target });
      onExecute({ ...data, generatedSQL: target });
      toast.success("Query re-executed.");
      setEditing(false);
    } catch (err) {
      toast.error(err.response?.data?.error || err.message);
    } finally {
      setLoading(false);
    }
  };

  // Simple keyword highlighter
  const highlight = (code) => {
    const keywords = /\b(SELECT|FROM|WHERE|JOIN|LEFT|RIGHT|INNER|OUTER|ON|GROUP BY|ORDER BY|HAVING|LIMIT|OFFSET|AS|AND|OR|NOT|IN|LIKE|BETWEEN|IS|NULL|COUNT|SUM|AVG|MIN|MAX|DISTINCT|WITH|UNION|INSERT|UPDATE|DELETE|CREATE|DROP|ALTER|TABLE|INDEX|BY)\b/gi;
    const parts = code.split(keywords);
    return parts.map((part, i) =>
      keywords.test(part) ? (
        <span key={i} className="sql-kw">{part}</span>
      ) : (
        <span key={i}>{part}</span>
      )
    );
  };

  return (
    <div className="sql-card">
      {/* Header */}
      <div className="sql-header">
        <div className="sql-title">
          <span className="sql-icon">⚙</span>
          Generated SQL
        </div>
        <div className="sql-actions">
          <button className="sql-btn" onClick={handleCopy}>
            {copied ? (
              <>
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <polyline points="20 6 9 17 4 12"/>
                </svg>
                Copied!
              </>
            ) : (
              <>
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <rect x="9" y="9" width="13" height="13" rx="2"/>
                  <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>
                </svg>
                Copy
              </>
            )}
          </button>
          <button
            className={`sql-btn ${editing ? "active" : ""}`}
            onClick={() => { setEditing(!editing); setEditedSQL(sql); }}
          >
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/>
              <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/>
            </svg>
            Edit
          </button>
          <button className="sql-btn run" onClick={handleRerun}>
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <polygon points="5 3 19 12 5 21 5 3"/>
            </svg>
            Run
          </button>
        </div>
      </div>

      {/* Code area */}
      <div className="sql-body">
        {editing ? (
          <textarea
            className="sql-editor"
            value={editedSQL}
            onChange={(e) => setEditedSQL(e.target.value)}
            spellCheck={false}
          />
        ) : (
          <pre className="sql-pre"><code>{highlight(sql)}</code></pre>
        )}
      </div>
    </div>
  );
}
