const express = require("express");
const router = express.Router();
const prisma = require("../prismaClient");

// GET /categories
router.get("/", async (req, res) => {
  try {
    const categories = await prisma.category.findMany({
      include: { equipments: true },
    });
    res.json(categories);
  } catch (e) {
    res.status(500).json({ error: "Error fetching categories" });
  }
});

// GET /categories/:id
router.get("/:id", async (req, res) => {
  try {
    const id = Number(req.params.id);
    const category = await prisma.category.findUnique({
      where: { id },
      include: { equipments: true },
    });
    if (!category) return res.status(404).json({ error: "Category not found" });
    res.json(category);
  } catch (e) {
    res.status(500).json({ error: "Error fetching category" });
  }
});

// POST /categories
router.post("/", async (req, res) => {
  try {
    const { name } = req.body;
    if (!name) return res.status(400).json({ error: "name is required" });

    const created = await prisma.category.create({ data: { name } });
    res.status(201).json(created);
  } catch (e) {
    res.status(500).json({ error: "Error creating category" });
  }
});

// DELETE /categories/:id
router.delete("/:id", async (req, res) => {
  try {
    const id = Number(req.params.id);

    // supprime d'abord les équipements liés (SQLite + relation obligatoire)
    await prisma.equipment.deleteMany({ where: { categoryId: id } });
    await prisma.category.delete({ where: { id } });

    res.status(204).send();
  } catch (e) {
    res.status(500).json({ error: "Error deleting category" });
  }
});

module.exports = router;
