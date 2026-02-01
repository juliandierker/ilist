import express from "express";
import cors from "cors";
import { pool, initDb, LIST_TYPES } from "./db.js";

const app = express();
const PORT = process.env.PORT ?? 3001;

app.use(cors());
app.use(express.json());

app.get("/api/items", async (req, res) => {
  try {
    const { type } = req.query;
    if (type && !LIST_TYPES.includes(type)) {
      return res.status(400).json({ error: "Invalid type" });
    }
    const result = type
      ? await pool.query(
          "SELECT id, type, title, notes, created_at FROM list_items WHERE type = $1 ORDER BY created_at DESC",
          [type]
        )
      : await pool.query(
          "SELECT id, type, title, notes, created_at FROM list_items ORDER BY created_at DESC"
        );
    res.json(result.rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to fetch items" });
  }
});

app.post("/api/items", async (req, res) => {
  try {
    const { type, title, notes } = req.body;
    if (!type || !title || !LIST_TYPES.includes(type)) {
      return res.status(400).json({ error: "type and title required; type must be movie, show, recipe, or book" });
    }
    const result = await pool.query(
      "INSERT INTO list_items (type, title, notes) VALUES ($1, $2, $3) RETURNING id, type, title, notes, created_at",
      [type, title.trim(), notes?.trim() ?? null]
    );
    res.status(201).json(result.rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to add item" });
  }
});

app.delete("/api/items/:id", async (req, res) => {
  try {
    const id = parseInt(req.params.id, 10);
    if (Number.isNaN(id)) return res.status(400).json({ error: "Invalid id" });
    const result = await pool.query("DELETE FROM list_items WHERE id = $1 RETURNING id", [id]);
    if (result.rowCount === 0) return res.status(404).json({ error: "Not found" });
    res.status(204).end();
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to delete item" });
  }
});

async function start() {
  try {
    await initDb();
    app.listen(PORT, () => console.log(`API running at http://localhost:${PORT}`));
  } catch (err) {
    console.error("DB init failed:", err.message);
    process.exit(1);
  }
}

start();
