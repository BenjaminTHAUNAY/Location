// backend/src/routes/equipmentRoutes.js
const express = require("express");
const router = express.Router();

let equipments = [];

// GET /equipments
router.get("/", (req, res) => {
  res.json(equipments);
});

// POST /equipments
router.post("/", (req, res) => {
  const { name, description, pricePerDay, status, categoryId } = req.body;

  const newEquipment = {
    id: Date.now(),
    name,
    description,
    pricePerDay: Number(pricePerDay),
    status: status || "AVAILABLE",
    categoryId: categoryId ?? null,
  };

  equipments.push(newEquipment);
  res.status(201).json(newEquipment);
});

// DELETE /equipments/:id
router.delete("/:id", (req, res) => {
  const id = Number(req.params.id);
  equipments = equipments.filter((e) => e.id !== id);
  res.json({ ok: true });
});

module.exports = router;
