// backend/src/server.js
const express = require("express");
const cors = require("cors");
require("dotenv").config();

const equipmentRoutes = require("./routes/equipmentRoutes");
const categoryRoutes = require("./routes/categoryRoutes");

const app = express();

// Middlewares
app.use(cors());
app.use(express.json());

// Routes API
app.use("/equipment", equipmentRoutes);
app.use("/categories", categoryRoutes);

// Route de test
app.get("/", (req, res) => {
  res.json({ message: "Backend API running ✔️" });
});

const PORT = process.env.PORT || 4000;

app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});
