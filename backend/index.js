import "dotenv/config";
import cors from "cors";
import express from "express";
import pool from "./db.js";

const app = express();
const PORT = process.env.PORT ?? 3000;

app.use(cors());
app.use(express.json());

app.get("/health", async (_req, res) => {
  try {
    await pool.query("SELECT 1");
    res.json({ status: "ok", database: "connected" });
  } catch (err) {
    res.status(503).json({ status: "error", database: "disconnected" });
  }
});

app.get("/api/campers", async (_req, res) => {
  try {
    const { rows } = await pool.query(
      "SELECT id, name, username, emoji FROM campers ORDER BY id"
    );
    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to fetch campers" });
  }
});

app.patch("/api/campers/:id", async (req, res) => {
  const id = parseInt(req.params.id, 10);
  const { username } = req.body;
  if (Number.isNaN(id) || typeof username !== "string" || !username.trim()) {
    return res.status(400).json({ error: "Invalid id or username" });
  }
  try {
    const { rows } = await pool.query(
      "UPDATE campers SET username = $1 WHERE id = $2 RETURNING id, name, username, emoji",
      [username.trim(), id]
    );
    if (rows.length === 0) {
      return res.status(404).json({ error: "Camper not found" });
    }
    res.json(rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to update username" });
  }
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
