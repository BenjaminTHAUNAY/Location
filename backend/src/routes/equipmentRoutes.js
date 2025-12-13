const express = require("express");
const router = express.Router();
const prisma = require("../prismaClient");

// GET /equipments
router.get("/", async (req, res) => {
  try {
    const equipments = await prisma.equipment.findMany({
      include: { category: true },
    });
    res.json(equipments);
  } catch (e) {
    res.status(500).json({ error: "Error fetching equipments" });
  }
});

// GET /equipments/:id
router.get("/:id", async (req, res) => {
  try {
    const id = Number(req.params.id);
    const equipment = await prisma.equipment.findUnique({
      where: { id },
      include: { category: true },
    });
    if (!equipment) return res.status(404).json({ error: "Equipment not found" });
    res.json(equipment);
  } catch (e) {
    res.status(500).json({ error: "Error fetching equipment" });
  }
});

// POST /equipments
router.post("/", async (req, res) => {
  try {
    const { name, description, dailyPrice, status, categoryId } = req.body;

    if (!name) return res.status(400).json({ error: "name is required" });
    if (dailyPrice === undefined) return res.status(400).json({ error: "dailyPrice is required" });
    if (!categoryId) return res.status(400).json({ error: "categoryId is required" });

    const created = await prisma.equipment.create({
      data: {
        name,
        description: description ?? null,
        dailyPrice: Number(dailyPrice),
        status: status ?? "AVAILABLE",
        categoryId: Number(categoryId),
      },
    });

    res.status(201).json(created);
  } catch (e) {
    res.status(500).json({ error: "Error creating equipment" });
  }
});

// DELETE /equipments/:id
router.delete("/:id", async (req, res) => {
  try {
    const id = Number(req.params.id);
    await prisma.equipment.delete({ where: { id } });
    res.status(204).send();
  } catch (e) {
    res.status(500).json({ error: "Error deleting equipment" });
  }
});

module.exports = router;
