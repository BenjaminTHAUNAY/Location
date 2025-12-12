// backend/src/routes/categoryRoutes.js
const express = require("express");
const router = express.Router();
const categoryController = require("../controllers/categoryController");

// GET all categories
router.get("/", categoryController.getAll);

// GET one category by ID
router.get("/:id", categoryController.getById);

// POST create category
router.post("/", categoryController.create);

// PUT update category
router.put("/:id", categoryController.update);

// DELETE remove category
router.delete("/:id", categoryController.remove);

module.exports = router;
