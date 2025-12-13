// prisma/seed.js
const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();

async function getOrCreateCategoryByName(name) {
  const existing = await prisma.category.findFirst({
    where: { name },
  });

  if (existing) return existing;

  return prisma.category.create({
    data: { name },
  });
}

async function main() {
  const categoriesNames = ["Ski", "Casque de ski", "Snowboard"];

  const categories = [];
  for (const name of categoriesNames) {
    const cat = await getOrCreateCategoryByName(name);
    categories.push(cat);
  }

  console.log("✅ Seed terminé (catégories créées/réutilisées)");
  console.log(categories);
}

main()
  .catch((e) => {
    console.error("❌ Seed error:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
