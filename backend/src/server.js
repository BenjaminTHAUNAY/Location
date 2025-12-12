import express from "express";
import dotenv from "dotenv";
import reservationsRouter from "./routes/reservations.js";

dotenv.config();

const app = express();
app.use(express.json());

app.use((req, res, next) => {
  const role = (req.headers["x-role"] || "USER").toUpperCase();
  const id = Number(req.headers["x-user-id"] || (role === "ADMIN" ? 2 : 1));
  req.user = { id, role };
  next();
});

app.get("/api/health", (req, res) => res.json({ ok: true }));
app.get("/", (req, res) => {
  res.send("API is running. Try /api/health");
});
app.use("/api/reservations", reservationsRouter);
const PORT = process.env.PORT || 3001;
app.listen(PORT, () => console.log(`API running on http://localhost:${PORT}`));
