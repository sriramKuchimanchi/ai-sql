# 🎓 QueryMind — AI SQL Generator

> Ask your student database anything in plain English. No SQL required.

![QueryMind Screenshot](https://placeholder.com/screenshot)

## ✨ Features

- **Natural Language → SQL** via Groq's LLaMA 3 70B model
- **Instant query execution** against a live NeonDB database
- **Query explanation** in plain English
- **Optimization suggestions** powered by AI
- **Schema viewer** — browse all tables and columns
- **Query history** — revisit past queries in the session
- **CSV export** — download results
- **Editable SQL** — tweak the generated query and re-run
- **Search & sort** results table

---

## 🗂 Project Structure

```
ai-sql-generator/
├── backend/
│   ├── server.js          # Express API server
│   ├── seed.sql           # Sample student database schema & data
│   ├── package.json
│   └── .env.example       # Copy to .env and fill in credentials
└── frontend/
    ├── public/
    │   └── index.html
    ├── src/
    │   ├── App.js / App.css
    │   ├── index.js / index.css
    │   └── components/
    │       ├── Header.*
    │       ├── QueryInput.*
    │       ├── SQLDisplay.*
    │       ├── ResultsTable.*
    │       ├── ExplanationPanel.*
    │       ├── OptimizationPanel.*
    │       ├── SchemaViewer.*
    │       ├── StatsBar.*
    │       └── EmptyState.*
    └── package.json
```

---

## 🚀 Setup & Installation

### Prerequisites

| Tool | Version |
|------|---------|
| Node.js | ≥ 18 |
| npm | ≥ 9 |


---

### 1. Clone / unzip the project

```bash
unzip ai-sql-generator.zip
cd ai-sql-generator
```

---

### 2. Set up NeonDB

1. Visit **https://neon.tech**
2. Sign up for a free account
3. Create a new project and database
4. Copy the connection string (postgres://...)
5. In your `backend/.env`, use it as your `DATABASE_URL`

Then load the sample schema and data:

```bash
psql <your-neon-connection-string> -f backend/seed.sql
```

This creates five tables: `students`, `courses`, `enrollments`, `assignments`, `submissions` — pre-populated with demo data.

---

### 3. Get a Groq API Key

1. Visit **https://console.groq.com**
2. Sign up (free tier available)
3. Create an API key under **API Keys**

---

### 4. Configure the backend

```bash
cd backend
cp .env.example .env
```

Edit `.env`:

```env
GROQ_API_KEY=gsk_your_key_here
DATABASE_URL=postgres://user:password@host/database

PORT=5000
```

---

### 5. Install & start the backend

```bash
# Inside /backend
npm install
npm start
```

The API will start at **http://localhost:5000**

Test it: `curl http://localhost:5000/api/health`

---

### 6. Install & start the frontend

```bash
# Inside /frontend
npm install
npm start
```

The React app will open at **http://localhost:3000**

> The `"proxy": "http://localhost:5000"` setting in `frontend/package.json` routes API calls automatically.

---

## 🧪 Sample Queries to Try

Once running, click the example chips or type:

| Natural Language | Expected SQL |
|-----------------|-------------|
| Show all students with GPA above 3.5 | `SELECT * FROM students WHERE gpa > 3.5` |
| Count students per department | `SELECT department, COUNT(*) FROM students GROUP BY department` |
| Top 5 students by GPA | `SELECT name, gpa FROM students ORDER BY gpa DESC LIMIT 5` |
| Which courses does Alice take? | `SELECT c.title FROM courses c JOIN enrollments e ON c.id = e.course_id JOIN students s ON e.student_id = s.id WHERE s.name LIKE 'Alice%'` |
| Average GPA by year | `SELECT year, AVG(gpa) FROM students GROUP BY year ORDER BY year` |

---

## 🛠 API Endpoints

### `GET /api/health`
Health check.

### `GET /api/schema`
Returns the database schema (tables + columns).

### `POST /api/query`
Main endpoint — converts natural language to SQL, executes it, explains it, and suggests optimizations.

**Body:**
```json
{ "naturalLanguageQuery": "Show all students with GPA above 3.5" }
```

**Response:**
```json
{
  "success": true,
  "naturalLanguageQuery": "...",
  "generatedSQL": "SELECT ...",
  "columns": ["id", "name", "gpa", "..."],
  "results": [...],
  "rowCount": 7,
  "queryError": null,
  "explanation": "This query retrieves...",
  "optimizationSuggestions": ["Add an index...", "..."]
}
```

### `POST /api/execute`
Execute a manually edited SQL query.

**Body:** `{ "sql": "SELECT ..." }`

---

## 🔒 Security

- Only `SELECT` and `WITH` queries are permitted.
- Dangerous keywords (`DROP`, `DELETE`, `INSERT`, `UPDATE`, `ALTER`, `TRUNCATE`) are blocked server-side.
- The LLM is instructed to generate only read-only queries.

---

## 🎨 Tech Stack

| Layer | Technology |
|-------|-----------|
| AI Model | LLaMA 3 70B via Groq API |
| Backend | Node.js + Express |
| Database | NeonDB (via `pg`) |
| Frontend | React 18 |
| Styling | Custom CSS with CSS variables |
| Fonts | Syne, Space Grotesk, JetBrains Mono |

---

## 📦 Production Build

```bash
cd frontend
npm run build
```

Serve the `build/` folder with any static server, or copy it into the backend to serve from Express.

---

## 🙋 FAQ

**Q: The LLM generates wrong SQL — what can I do?**  
A: Click **Edit** on the SQL panel to manually correct it, then click **Run**.

**Q: Can I use a different database?**  
A: Yes — swap the `pg` pool for another driver (MySQL, SQLite, etc.) and adjust the schema query in `server.js`.

**Q: Can I use a different model?**  
A: Yes — change the `model` field in `server.js` to any Groq-supported model (e.g., `mixtral-8x7b-32768`).

---

## 📄 License

MIT — free to use and modify for educational purposes.
