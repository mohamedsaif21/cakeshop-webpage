import "dotenv/config";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "../generated/prisma/client";
import sourceMenu from "../data/menu.json";

const connectionString = process.env.DATABASE_URL;
if (!connectionString) {
  throw new Error("DATABASE_URL is required to seed the menu database.");
}

const prisma = new PrismaClient({
  adapter: new PrismaPg({ connectionString }),
});

function menuCategory(value: string): "brownies" | "cakes" {
  if (value === "brownies" || value === "cakes") return value;
  throw new Error(`Unsupported menu category in data/menu.json: ${value}`);
}

async function main() {
  const menuItems = sourceMenu.filter((item) => item.id !== "test");
  for (const [sortOrder, item] of menuItems.entries()) {
    const data = {
      name: item.name,
      cat: menuCategory(item.cat),
      isBlondie: item.isBlondie ?? false,
      popular: item.popular ?? false,
      half: item.half,
      full: item.full,
      badge: item.badge ?? null,
      shortDesc: item.shortDesc,
      about: item.about,
      halfLabel: item.halfLabel,
      fullLabel: item.fullLabel,
      photo: item.photo ?? null,
      active: item.active,
      sortOrder,
      updatedAt: item.updatedAt ? new Date(item.updatedAt) : new Date(),
    };

    await prisma.menuItem.upsert({
      where: { id: item.id },
      create: {
        id: item.id,
        ...data,
        createdAt: item.createdAt ? new Date(item.createdAt) : new Date(),
      },
      update: data,
    });
  }
}

main()
  .catch((error: unknown) => {
    console.error("Could not seed menu data:", error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
