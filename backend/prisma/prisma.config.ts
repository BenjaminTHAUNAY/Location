import { PrismaClient } from "@prisma/client";
import { sqliteAdapter } from "@prisma/adapter-node-sqlite"; // SQLite adapter pour Prisma 7

export const client = new PrismaClient({
  adapter: sqliteAdapter({
    db: "./dev.db" // fichier SQLite
  })
});
