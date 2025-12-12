// backend/src/routes/categoryRoutes.js
const express = require("express");
const router = express.Router();

let categories = [];

// GET /categories
router.get("/", (req, res) => {
  res.json(categories);
});

// GET /categories/:id
router.get("/:id", (req, res) => {
  const id = Number(req.params.id);
  const cat = categories.find((c) => c.id === id);
  if (!cat) return res.status(404).json({ message: "Category not found" });
  res.json(cat);
});

// POST /categories
router.post("/", (req, res) => {
  const { name } = req.body;

  const newCategory = {
    id: Date.now(),
    name,
  };

  categories.push(newCategory);
  res.status(201).json(newCategory);
});

// DELETE /categories/:id
router.delete("/:id", (req, res) => {
  const id = Number(req.params.id);
  categories = categories.filter((c) => c.id !== id);
  res.json({ ok: true });
});

module.exports = router;
