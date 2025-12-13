import { client } from "./prisma/prisma.config.js";

async function main() {
  const users = await client.user.findMany();
  console.log(users);
}

main();
