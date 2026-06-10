import React, { useState, useEffect } from "react";
import { Toaster } from "react-hot-toast";
import Header from "./components/Header";
import QueryInput from "./components/QueryInput";
import SQLDisplay from "./components/SQLDisplay";
import ResultsTable from "./components/ResultsTable";
import ExplanationPanel from "./components/ExplanationPanel";
import OptimizationPanel from "./components/OptimizationPanel";
import SchemaViewer from "./components/SchemaViewer";
import EmptyState from "./components/EmptyState";
import StatsBar from "./components/StatsBar";
import "./App.css";

export default function App() {
  const [queryResult, setQueryResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [schemaOpen, setSchemaOpen] = useState(false);
  const [queryHistory, setQueryHistory] = useState([]);
  const [activeTab, setActiveTab] = useState("results");

  // Load history from sessionStorage
  useEffect(() => {
    const saved = sessionStorage.getItem("queryHistory");
    if (saved) {
      try { setQueryHistory(JSON.parse(saved)); } catch {}
    }
  }, []);

  const handleQueryResult = (result) => {
    setQueryResult(result);
    setActiveTab("results");
    if (result && result.naturalLanguageQuery) {
      const updated = [
        { query: result.naturalLanguageQuery, sql: result.generatedSQL, ts: Date.now() },
        ...queryHistory,
      ].slice(0, 10);
      setQueryHistory(updated);
      sessionStorage.setItem("queryHistory", JSON.stringify(updated));
    }
  };

  return (
    <div className="app-root">
      <Toaster
        position="top-right"
        toastOptions={{
          style: {
            background: "var(--bg-elevated)",
            color: "var(--text-primary)",
            border: "1px solid var(--border-bright)",
            fontFamily: "var(--font-body)",
            fontSize: "14px",
          },
        }}
      />

      <Header onSchemaToggle={() => setSchemaOpen(!schemaOpen)} schemaOpen={schemaOpen} />

      <main className="main-layout">
        {/* ── Left panel ── */}
        <aside className="left-panel">
          <QueryInput
            onResult={handleQueryResult}
            setLoading={setLoading}
            loading={loading}
            history={queryHistory}
          />

          {schemaOpen && <SchemaViewer />}
        </aside>

        {/* ── Right panel ── */}
        <section className="right-panel">
          {queryResult ? (
            <>
              <StatsBar result={queryResult} />

              <SQLDisplay
                sql={queryResult.generatedSQL}
                onExecute={handleQueryResult}
                setLoading={setLoading}
              />

              <div className="tabs">
                {["results", "explanation", "optimization"].map((t) => (
                  <button
                    key={t}
                    className={`tab-btn ${activeTab === t ? "active" : ""}`}
                    onClick={() => setActiveTab(t)}
                  >
                    {t === "results" && "📊 "}
                    {t === "explanation" && "💡 "}
                    {t === "optimization" && "⚡ "}
                    {t.charAt(0).toUpperCase() + t.slice(1)}
                    {t === "results" && queryResult.rowCount != null && (
                      <span className="tab-badge">{queryResult.rowCount}</span>
                    )}
                  </button>
                ))}
              </div>

              <div className="tab-content animate-fade-in" key={activeTab}>
                {activeTab === "results" && (
                  <ResultsTable
                    columns={queryResult.columns}
                    rows={queryResult.results}
                    error={queryResult.queryError}
                  />
                )}
                {activeTab === "explanation" && (
                  <ExplanationPanel text={queryResult.explanation} />
                )}
                {activeTab === "optimization" && (
                  <OptimizationPanel suggestions={queryResult.optimizationSuggestions} />
                )}
              </div>
            </>
          ) : (
            <EmptyState loading={loading} />
          )}
        </section>
      </main>
    </div>
  );
}
