// backend/src/routes/equipmentRoutes.js
const express = require("express");
const router = express.Router();

const equipmentController = require("../controllers/equipmentController");

// GET /equipment
router.get("/", equipmentController.getAll);

router.get("/:id", equipmentController.getById);


// POST /equipment
router.post("/", equipmentController.create);

// PUT /equipment/:id
router.put("/:id", equipmentController.update);

// DELETE /equipment/:id
router.delete("/:id", equipmentController.remove);

module.exports = router;
