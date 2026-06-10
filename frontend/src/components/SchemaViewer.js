import React, { useState, useEffect } from "react";
import axios from "axios";
import "./SchemaViewer.css";

export default function SchemaViewer() {
  const [schema, setSchema] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    axios.get("/api/schema")
      .then(res => { setSchema(res.data.schema); setLoading(false); })
      .catch(err => { setError(err.message); setLoading(false); });
  }, []);

  const tables = schema
    ? schema.split("\n\n").map(block => {
        const lines = block.split("\n");
        const name = lines[0]?.replace("Table: ", "").trim();
        const cols = lines[1]?.replace("Columns: ", "").trim().split(", ") || [];
        return { name, cols };
      })
    : [];

  return (
    <div className="schema-card">
      <div className="schema-header">
        <span>🗄</span> Database Schema
      </div>

      {loading && (
        <div className="schema-loading">
          <div className="spinner" style={{ borderTopColor: "var(--accent-primary)" }}></div>
          Fetching schema…
        </div>
      )}

      {error && (
        <div className="schema-error">
          ⚠ Could not connect to database.<br />
          <small>{error}</small>
        </div>
      )}

      {!loading && !error && tables.map(t => (
        <div key={t.name} className="schema-table">
          <div className="schema-table-name">
            <span className="tbl-icon">▦</span>
            {t.name}
          </div>
          <div className="schema-cols">
            {t.cols.map((col, i) => {
              const [colName, ...typeArr] = col.split(" ");
              const colType = typeArr.join(" ");
              return (
                <div key={i} className="schema-col">
                  <span className="col-name">{colName}</span>
                  <span className="col-type">{colType}</span>
                </div>
              );
            })}
          </div>
        </div>
      ))}
    </div>
  );
}
