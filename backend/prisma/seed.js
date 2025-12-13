import prismaPkg from "@prisma/client";
const { PrismaClient } = prismaPkg;

const prisma = new PrismaClient();

async function main() {
  
  await prisma.user.upsert({
    where: { email: "user1@test.com" },
    update: {},
    create: { email: "user1@test.com", password: "test", role: "USER" },
  });

  await prisma.user.upsert({
    where: { email: "admin@test.com" },
    update: {},
    create: { email: "admin@test.com", password: "test", role: "ADMIN" },
  });

  // Equipment
  await prisma.equipment.upsert({
    where: { id: 1 },
    update: { isActive: true, isPublic: true },
    create: { name: "Perceuse", description: "Perceuse filaire", isActive: true, isPublic: true },
  });
}

main()
  .then(() => prisma.$disconnect())
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
  });
