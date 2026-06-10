import React, { useState, useMemo } from "react";
import "./ResultsTable.css";

export default function ResultsTable({ columns = [], rows = [], error }) {
  const [search, setSearch] = useState("");
  const [sortCol, setSortCol] = useState(null);
  const [sortDir, setSortDir] = useState("asc");
  const [page, setPage] = useState(1);
  const PER_PAGE = 20;

  const handleSort = (col) => {
    if (sortCol === col) setSortDir(d => d === "asc" ? "desc" : "asc");
    else { setSortCol(col); setSortDir("asc"); }
    setPage(1);
  };

  const filtered = useMemo(() => {
    if (!rows) return [];
    let result = rows;
    if (search) {
      const q = search.toLowerCase();
      result = result.filter(row =>
        Object.values(row).some(v => String(v ?? "").toLowerCase().includes(q))
      );
    }
    if (sortCol) {
      result = [...result].sort((a, b) => {
        const va = a[sortCol] ?? "";
        const vb = b[sortCol] ?? "";
        const cmp = String(va).localeCompare(String(vb), undefined, { numeric: true });
        return sortDir === "asc" ? cmp : -cmp;
      });
    }
    return result;
  }, [rows, search, sortCol, sortDir]);

  const total = filtered.length;
  const pages = Math.max(1, Math.ceil(total / PER_PAGE));
  const paged = filtered.slice((page - 1) * PER_PAGE, page * PER_PAGE);

  const exportCSV = () => {
    const header = columns.join(",");
    const body = rows.map(r => columns.map(c => `"${r[c] ?? ""}"`).join(",")).join("\n");
    const blob = new Blob([header + "\n" + body], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a"); a.href = url; a.download = "results.csv"; a.click();
  };

  if (error) {
    return (
      <div className="results-error">
        <div className="error-icon">⚠</div>
        <div>
          <div className="error-title">Query Execution Error</div>
          <div className="error-msg">{error}</div>
        </div>
      </div>
    );
  }

  if (!rows || rows.length === 0) {
    return (
      <div className="results-empty">
        <div className="empty-icon">🔍</div>
        <div className="empty-text">No results returned</div>
        <div className="empty-sub">The query ran successfully but returned 0 rows.</div>
      </div>
    );
  }

  return (
    <div className="results-card">
      {/* Toolbar */}
      <div className="results-toolbar">
        <div className="results-count">
          <span className="count-num">{total}</span> rows
          {search && ` (filtered from ${rows.length})`}
        </div>
        <div className="results-controls">
          <input
            className="results-search"
            placeholder="Search results…"
            value={search}
            onChange={e => { setSearch(e.target.value); setPage(1); }}
          />
          <button className="btn btn-ghost export-btn" onClick={exportCSV}>
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
              <polyline points="7 10 12 15 17 10"/>
              <line x1="12" y1="15" x2="12" y2="3"/>
            </svg>
            Export CSV
          </button>
        </div>
      </div>

      {/* Table */}
      <div className="table-wrapper">
        <table className="results-table">
          <thead>
            <tr>
              <th className="row-num-th">#</th>
              {columns.map(col => (
                <th key={col} onClick={() => handleSort(col)} className="sortable-th">
                  {col}
                  <span className="sort-icon">
                    {sortCol === col ? (sortDir === "asc" ? " ↑" : " ↓") : " ↕"}
                  </span>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {paged.map((row, i) => (
              <tr key={i} className={i % 2 === 0 ? "even" : "odd"}>
                <td className="row-num">{(page - 1) * PER_PAGE + i + 1}</td>
                {columns.map(col => (
                  <td key={col} className="cell">
                    {row[col] === null || row[col] === undefined
                      ? <span className="null-val">NULL</span>
                      : String(row[col])}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      {pages > 1 && (
        <div className="pagination">
          <button className="pg-btn" disabled={page === 1} onClick={() => setPage(1)}>«</button>
          <button className="pg-btn" disabled={page === 1} onClick={() => setPage(p => p - 1)}>‹</button>
          <span className="pg-info">Page {page} of {pages}</span>
          <button className="pg-btn" disabled={page === pages} onClick={() => setPage(p => p + 1)}>›</button>
          <button className="pg-btn" disabled={page === pages} onClick={() => setPage(pages)}>»</button>
        </div>
      )}
    </div>
  );
}
