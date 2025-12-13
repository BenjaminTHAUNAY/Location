// backend/prisma/seed.js
const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();

async function main() {
  console.log("🌱 Seeding database...");

  // 1) Catégories
  const ski = await prisma.category.upsert({
    where: { id: 1 },
    update: {},
    create: {
      name: "Ski",
    },
  });

  const snowboard = await prisma.category.upsert({
    where: { id: 2 },
    update: {},
    create: {
      name: "Snowboard",
    },
  });

  const rando = await prisma.category.upsert({
    where: { id: 3 },
    update: {},
    create: {
      name: "Randonnée",
    },
  });

  // 2) Équipements
  await prisma.equipment.upsert({
    where: { id: 1 },
    update: {},
    create: {
      name: "Casque de ski",
      description: "Casque taille M",
      dailyPrice: 12.5,
      status: "AVAILABLE",
      categoryId: ski.id,
    },
  });

  await prisma.equipment.upsert({
    where: { id: 2 },
    update: {},
    create: {
      name: "Snowboard débutant",
      description: "Snowboard 150cm, niveau débutant",
      dailyPrice: 25.0,
      status: "AVAILABLE",
      categoryId: snowboard.id,
    },
  });

  await prisma.equipment.upsert({
    where: { id: 3 },
    update: {},
    create: {
      name: "Raquettes de randonnée",
      description: "Raquettes et bâtons",
      dailyPrice: 18.0,
      status: "AVAILABLE",
      categoryId: rando.id,
    },
  });

  console.log("✅ Seed terminé !");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
