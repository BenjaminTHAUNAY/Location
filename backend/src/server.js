// backend/src/server.js
const express = require("express");
const cors = require("cors");
require("dotenv").config();

const equipmentRoutes = require("./routes/equipmentRoutes");
const categoryRoutes = require("./routes/categoryRoutes");

const app = express();

app.use(cors());
app.use(express.json());

// ✅ on met au PLURIEL pour matcher le frontend
app.use("/equipments", equipmentRoutes);
app.use("/categories", categoryRoutes);

app.get("/", (req, res) => {
  res.json({ message: "Backend API running ✔️" });
});

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => console.log(`🚀 Server running on http://localhost:${PORT}`));
