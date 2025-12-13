// backend/prisma/seed.js
const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();

async function getOrCreateCategory(name) {
  const existing = await prisma.category.findFirst({ where: { name } });
  if (existing) return existing;
  return prisma.category.create({ data: { name } });
}

async function getOrCreateEquipment(name, data) {
  const existing = await prisma.equipment.findFirst({ where: { name } });
  if (existing) return existing;
  return prisma.equipment.create({ data });
}

async function main() {
  const ski = await getOrCreateCategory("Ski");
  const casque = await getOrCreateCategory("Casque de ski");
  const snowboard = await getOrCreateCategory("Snowboard");

  await getOrCreateEquipment("Skis Rossignol", {
    name: "Skis Rossignol",
    description: "Skis polyvalents piste",
    dailyPrice: 25,
    status: "AVAILABLE",
    categoryId: ski.id,
  });

  await getOrCreateEquipment("Casque Salomon", {
    name: "Casque Salomon",
    description: "Casque léger et confortable",
    dailyPrice: 8,
    status: "AVAILABLE",
    categoryId: casque.id,
  });

  await getOrCreateEquipment("Snowboard Burton", {
    name: "Snowboard Burton",
    description: "Snowboard all-mountain",
    dailyPrice: 30,
    status: "AVAILABLE",
    categoryId: snowboard.id,
  });

  console.log("✅ Seed terminé (categories + equipments)");
}

main()
  .catch((e) => {
    console.error("❌ Seed error:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
