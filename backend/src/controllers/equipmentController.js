const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();

// GET all equipment
exports.getAll = async (req, res) => {
  try {
    const equipments = await prisma.equipment.findMany({
      include: { category: true },
    });
    res.json(equipments);
  } catch (error) {
    console.error("Error fetching equipment:", error);
    res.status(500).json({ error: "Error fetching equipment" });
  }
};

// GET equipment by ID
exports.getById = async (req, res) => {
  try {
    const id = parseInt(req.params.id);

    const equipment = await prisma.equipment.findUnique({
      where: { id },
      include: { category: true },
    });

    if (!equipment) {
      return res.status(404).json({ error: "Equipment not found" });
    }

    res.json(equipment);
  } catch (error) {
    console.error("Error fetching equipment by ID:", error);
    res.status(500).json({ error: "Error fetching equipment" });
  }
};

// CREATE equipment
exports.create = async (req, res) => {
  try {
    const { name, description, dailyPrice, status, categoryId } = req.body;

    const newEquipment = await prisma.equipment.create({
      data: {
        name,
        description,
        dailyPrice,
        status,
        categoryId,
      },
    });

    res.status(201).json(newEquipment);
  } catch (error) {
    console.error("Error creating equipment:", error);
    res.status(500).json({ error: "Error creating equipment" });
  }
};

// UPDATE equipment
exports.update = async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    const { name, description, dailyPrice, status, categoryId } = req.body;

    const updated = await prisma.equipment.update({
      where: { id },
      data: {
        name,
        description,
        dailyPrice,
        status,
        categoryId,
      },
    });

    res.json(updated);
  } catch (error) {
    console.error("Error updating equipment:", error);
    res.status(500).json({ error: "Error updating equipment" });
  }
};

// DELETE equipment
exports.remove = async (req, res) => {
  try {
    const id = parseInt(req.params.id);

    await prisma.equipment.delete({
      where: { id },
    });

    res.json({ message: "Equipment deleted successfully" });
  } catch (error) {
    console.error("Error deleting equipment:", error);
    res.status(500).json({ error: "Error deleting equipment" });
  }
};
