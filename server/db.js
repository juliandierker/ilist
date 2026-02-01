import pg from "pg";
import { config } from "dotenv";

config();

const { Pool } = pg;

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});

const LIST_TYPES = ["movie", "show", "recipe", "book"];

async function initDb() {
  const client = await pool.connect();
  try {
    await client.query(`
      CREATE TABLE IF NOT EXISTS list_items (
        id SERIAL PRIMARY KEY,
        type TEXT NOT NULL CHECK (type IN ('movie', 'show', 'recipe', 'book')),
        title TEXT NOT NULL,
        notes TEXT,
        created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
      );
    `);
  } finally {
    client.release();
  }
}

export { pool, initDb, LIST_TYPES };
