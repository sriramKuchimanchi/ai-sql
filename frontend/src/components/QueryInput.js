import React, { useState, useRef } from "react";
import axios from "axios";
import toast from "react-hot-toast";
import "./QueryInput.css";

const EXAMPLES = [
  "Show all students with a GPA above 3.5",
  "List students in the Computer Science department",
  "Find the top 5 students by GPA",
  "Count students per department",
  "Show all courses with their instructors",
  "Which students are enrolled in Machine Learning?",
  "Find assignments due this month",
  "Show average GPA by department",
];

export default function QueryInput({ onResult, setLoading, loading, history }) {
  const [query, setQuery] = useState("");
  const [showHistory, setShowHistory] = useState(false);
  const textareaRef = useRef(null);

  const handleSubmit = async () => {
    if (!query.trim()) {
      toast.error("Please enter a question first.");
      return;
    }
    setLoading(true);
    try {
      const { data } = await axios.post("/api/query", {
        naturalLanguageQuery: query.trim(),
      });
      onResult(data);
      toast.success("Query generated successfully!");
    } catch (err) {
      const msg = err.response?.data?.error || err.message || "Unknown error";
      toast.error(msg);
    } finally {
      setLoading(false);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter" && (e.ctrlKey || e.metaKey)) handleSubmit();
  };

  const useExample = (ex) => {
    setQuery(ex);
    textareaRef.current?.focus();
  };

  const useHistory = (item) => {
    setQuery(item.query);
    setShowHistory(false);
    textareaRef.current?.focus();
  };

  return (
    <div className="query-card">
      {/* Header */}
      <div className="qc-header">
        <div className="qc-title">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="11" cy="11" r="8"/>
            <path d="m21 21-4.35-4.35"/>
          </svg>
          Ask Your Database
        </div>
        {history.length > 0 && (
          <button
            className="history-toggle"
            onClick={() => setShowHistory(!showHistory)}
          >
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M3 3h7v7H3zM14 3h7v7h-7zM14 14h7v7h-7zM3 14h7v7H3z"/>
            </svg>
            History
          </button>
        )}
      </div>

      {/* History dropdown */}
      {showHistory && (
        <div className="history-dropdown">
          {history.map((item, i) => (
            <button key={i} className="history-item" onClick={() => useHistory(item)}>
              <span className="history-icon">⏱</span>
              <span className="history-text">{item.query}</span>
            </button>
          ))}
        </div>
      )}

      {/* Textarea */}
      <div className="textarea-wrapper">
        <div className="textarea-glow"></div>
        <textarea
          ref={textareaRef}
          className="query-textarea"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Ask in plain English…&#10;e.g. Show all students with GPA above 3.5"
          rows={4}
        />
        <div className="textarea-hint">⌘ Enter to run</div>
      </div>

      {/* Submit button */}
      <button
        className="btn btn-primary submit-btn"
        onClick={handleSubmit}
        disabled={loading}
      >
        {loading ? (
          <>
            <div className="spinner" />
            Generating SQL…
          </>
        ) : (
          <>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path d="M5 12h14M12 5l7 7-7 7"/>
            </svg>
            Generate & Run Query
          </>
        )}
      </button>

      {/* Divider */}
      <div className="qc-divider">
        <span>Quick examples</span>
      </div>

      {/* Examples */}
      <div className="examples-grid">
        {EXAMPLES.map((ex, i) => (
          <button key={i} className="example-chip" onClick={() => useExample(ex)}>
            {ex}
          </button>
        ))}
      </div>
    </div>
  );
}
