// backend/src/controllers/categoryController.js
const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();

// GET all categories
exports.getAll = async (req, res) => {
  try {
    const categories = await prisma.category.findMany({
      include: { equipments: true },
    });
    res.json(categories);
  } catch (error) {
    res.status(500).json({ error: "Error fetching categories" });
  }
};

// GET category by ID
exports.getById = async (req, res) => {
  try {
    const id = parseInt(req.params.id);

    const category = await prisma.category.findUnique({
      where: { id },
      include: { equipments: true },
    });

    if (!category) {
      return res.status(404).json({ error: "Category not found" });
    }

    res.json(category);
  } catch (error) {
    res.status(500).json({ error: "Error fetching category" });
  }
};

// CREATE
exports.create = async (req, res) => {
  try {
    const newCategory = await prisma.category.create({
      data: req.body,
    });
    res.status(201).json(newCategory);
  } catch (error) {
    res.status(500).json({ error: "Error creating category" });
  }
};

// UPDATE
exports.update = async (req, res) => {
  try {
    const id = parseInt(req.params.id);

    const updatedCategory = await prisma.category.update({
      where: { id },
      data: req.body,
    });

    res.json(updatedCategory);
  } catch (error) {
    res.status(500).json({ error: "Error updating category" });
  }
};

// DELETE
exports.remove = async (req, res) => {
  try {
    const id = parseInt(req.params.id);

    await prisma.category.delete({
      where: { id },
    });

    res.json({ message: "Category deleted successfully" });
  } catch (error) {
    res.status(500).json({ error: "Error deleting category" });
  }
};
