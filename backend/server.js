require("dotenv").config();
const express = require("express");
const cors = require("cors");
const Groq = require("groq-sdk");
const { Pool } = require("pg");

const app = express();
app.use(cors());
app.use(express.json());

// ── Groq client ──────────────────────────────────────────────────────────────
const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });

// ── PostgreSQL pool ───────────────────────────────────────────────────────────
const pool = new Pool({
  host: process.env.DB_HOST || "localhost",
  port: parseInt(process.env.DB_PORT) || 5432,
  database: process.env.DB_NAME,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  ssl: {
    rejectUnauthorized: false,
  },
});

// ── Helpers ───────────────────────────────────────────────────────────────────

/**
 * Fetch the live schema from PostgreSQL so the LLM always has accurate context.
 */
async function getSchema() {
  try {
    const result = await pool.query(`
      SELECT
        t.table_name,
        string_agg(c.column_name || ' ' || c.data_type, ', ' ORDER BY c.ordinal_position) AS columns
      FROM information_schema.tables t
      JOIN information_schema.columns c ON t.table_name = c.table_name
      WHERE t.table_schema = 'public'
        AND t.table_type = 'BASE TABLE'
      GROUP BY t.table_name
      ORDER BY t.table_name;
    `);

    if (result.rows.length === 0) return "No tables found in the database.";

    return result.rows
      .map((r) => `Table: ${r.table_name}\nColumns: ${r.columns}`)
      .join("\n\n");
  } catch (err) {
    return "Schema unavailable — database connection issue.";
  }
}

/**
 * Extract a clean SQL statement from the LLM response.
 */
function extractSQL(text) {
  // Try fenced code block first
  const fenced = text.match(/```(?:sql)?\s*([\s\S]*?)```/i);
  if (fenced) return fenced[1].trim();

  // Fall back to lines that look like SQL
  const lines = text.split("\n").filter((l) => {
    const u = l.trim().toUpperCase();
    return (
      u.startsWith("SELECT") ||
      u.startsWith("WITH") ||
      u.startsWith("INSERT") ||
      u.startsWith("UPDATE") ||
      u.startsWith("DELETE") ||
      u.startsWith("CREATE") ||
      u.startsWith("DROP") ||
      u.startsWith("ALTER") ||
      u.startsWith("FROM") ||
      u.startsWith("WHERE") ||
      u.startsWith("JOIN") ||
      u.startsWith("GROUP") ||
      u.startsWith("ORDER") ||
      u.startsWith("HAVING") ||
      u.startsWith("LIMIT")
    );
  });
  if (lines.length) return lines.join("\n").trim();

  return text.trim();
}

/**
 * Basic safety validation — only allow read-only SELECT / WITH queries.
 */
function validateSQL(sql) {
  const upper = sql.trim().toUpperCase();
  const dangerous = [
    "DROP",
    "DELETE",
    "TRUNCATE",
    "INSERT",
    "UPDATE",
    "ALTER",
    "CREATE",
    "EXEC",
    "EXECUTE",
    "--",
    ";--",
  ];

  for (const kw of dangerous) {
    if (upper.includes(kw)) {
      return {
        valid: false,
        error: `Query contains forbidden keyword: ${kw}. Only SELECT queries are allowed.`,
      };
    }
  }
  if (!upper.startsWith("SELECT") && !upper.startsWith("WITH")) {
    return {
      valid: false,
      error: "Only SELECT queries are permitted.",
    };
  }
  return { valid: true };
}

// ── Routes ────────────────────────────────────────────────────────────────────

/** Health-check */
app.get("/api/health", (req, res) => {
  res.json({ status: "ok", message: "AI SQL Generator API is running" });
});

/** Return DB schema to the frontend */
app.get("/api/schema", async (req, res) => {
  try {
    const schema = await getSchema();
    res.json({ schema });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

/** Main endpoint — natural language → SQL → execute → explain → optimise */
app.post("/api/query", async (req, res) => {
  const { naturalLanguageQuery } = req.body;

  if (!naturalLanguageQuery?.trim()) {
    return res.status(400).json({ error: "Query cannot be empty." });
  }

  try {
    const schema = await getSchema();

    // ── Step 1: Generate SQL ──────────────────────────────────────────────────
    const sqlResponse = await groq.chat.completions.create({
      model: "llama-3.3-70b-versatile",
      messages: [
        {
          role: "system",
          content: `You are an expert PostgreSQL query generator.
Given a database schema and a natural language request, generate ONLY the SQL query — no explanations, no markdown prose, just the SQL statement inside a single \`\`\`sql ... \`\`\` block.
Rules:
- Only SELECT queries.
- Use correct table and column names from the schema.
- Never use DROP, DELETE, INSERT, UPDATE, ALTER, or TRUNCATE.

Database Schema:
${schema}`,
        },
        {
          role: "user",
          content: naturalLanguageQuery,
        },
      ],
      temperature: 0.1,
      max_tokens: 500,
    });

    const rawSQL = sqlResponse.choices[0]?.message?.content || "";
    const generatedSQL = extractSQL(rawSQL);

    // ── Step 2: Validate ──────────────────────────────────────────────────────
    const validation = validateSQL(generatedSQL);
    if (!validation.valid) {
      return res.status(400).json({ error: validation.error, generatedSQL });
    }

    // ── Step 3: Execute ───────────────────────────────────────────────────────
    let queryResults = null;
    let queryError = null;
    let columns = [];
    let rowCount = 0;

    try {
      const result = await pool.query(generatedSQL);
      queryResults = result.rows;
      columns = result.fields?.map((f) => f.name) || [];
      rowCount = result.rowCount || result.rows.length;
    } catch (dbErr) {
      queryError = dbErr.message;
    }

    // ── Step 4 & 5: Explain + Optimise (parallel) ─────────────────────────────
    const [explainResponse, optimizeResponse] = await Promise.all([
      groq.chat.completions.create({
        model: "llama-3.3-70b-versatile",
        messages: [
          {
            role: "system",
            content:
              "You are a helpful database tutor. Explain the given SQL query in simple, friendly English in 2-3 sentences. No technical jargon. No markdown headers.",
          },
          {
            role: "user",
            content: `Explain this SQL query:\n${generatedSQL}`,
          },
        ],
        temperature: 0.3,
        max_tokens: 200,
      }),
      groq.chat.completions.create({
        model: "llama-3.3-70b-versatile",
        messages: [
          {
            role: "system",
            content: `You are a PostgreSQL performance expert. Analyze the SQL query and return exactly 3 concise optimization tips as a JSON array of strings. No markdown, no extra keys — just the array.
Example: ["Add an index on the salary column.", "Avoid SELECT * — specify only needed columns.", "Filter rows earlier using a WHERE clause."]`,
          },
          {
            role: "user",
            content: `Optimize this SQL query:\n${generatedSQL}`,
          },
        ],
        temperature: 0.2,
        max_tokens: 300,
      }),
    ]);

    const explanation =
      explainResponse.choices[0]?.message?.content?.trim() || "";

    let optimizationSuggestions = [];
    try {
      const raw = optimizeResponse.choices[0]?.message?.content || "[]";
      const cleaned = raw.replace(/```(?:json)?/gi, "").replace(/```/g, "").trim();
      optimizationSuggestions = JSON.parse(cleaned);
      if (!Array.isArray(optimizationSuggestions)) optimizationSuggestions = [cleaned];
    } catch {
      optimizationSuggestions = [
        optimizeResponse.choices[0]?.message?.content?.trim() ||
          "No suggestions available.",
      ];
    }

    // ── Response ──────────────────────────────────────────────────────────────
    res.json({
      success: true,
      naturalLanguageQuery,
      generatedSQL,
      columns,
      results: queryResults,
      rowCount,
      queryError,
      explanation,
      optimizationSuggestions,
    });
  } catch (err) {
    console.error("API Error:", err);
    res.status(500).json({ error: err.message || "Internal server error" });
  }
});

/** Execute a manually edited SQL query */
app.post("/api/execute", async (req, res) => {
  const { sql } = req.body;
  if (!sql?.trim()) return res.status(400).json({ error: "SQL cannot be empty." });

  const validation = validateSQL(sql);
  if (!validation.valid) return res.status(400).json({ error: validation.error });

  try {
    const result = await pool.query(sql);
    res.json({
      success: true,
      columns: result.fields?.map((f) => f.name) || [],
      results: result.rows,
      rowCount: result.rowCount || result.rows.length,
    });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// ── Start ─────────────────────────────────────────────────────────────────────
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`\n🚀  AI SQL Generator API running on http://localhost:${PORT}\n`);
});