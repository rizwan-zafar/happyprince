import { readFileSync } from "node:fs";
import bcrypt from "bcryptjs";
import { prisma } from "../lib/db.js";
import { loadCatalog } from "./catalog.js";

// Plain `node prisma/seed.js` does not read .env by itself.
try {
  process.loadEnvFile();
} catch {
  // variables already provided by the environment
}

async function main() {
  const email = process.env.ADMIN_SEED_EMAIL;
  const password = process.env.ADMIN_SEED_PASSWORD;
  if (!email || !password) throw new Error("Set ADMIN_SEED_EMAIL and ADMIN_SEED_PASSWORD in .env");
  await prisma.admin.upsert({
    where: { email },
    update: {},
    create: { name: "Admin", email, password: await bcrypt.hash(password, 10) },
  });

  await prisma.siteSettings.upsert({
    where: { id: 1 },
    update: {},
    create: {
      id: 1,
      tagline: "Smart picks for a happier home and everyday life.",
      footerText: "Happy Prime Store gathers useful products in one place and links you to Amazon to buy them.",
      contactEmail: "hello@happyprince.local",
    },
  });

  // Starter data only goes into an empty shop.
  if ((await prisma.category.count()) > 0) return;
  await loadCatalog(prisma);
  await prisma.guide.create({
    data: {
      title: "How to choose before you buy",
      slug: "how-to-choose-before-you-buy",
      excerpt: "Four quick checks worth making on any product page.",
      content: "1. Read the newest reviews, not only the top ones.\n2. Check the measurements against the space you have.\n3. Look at who sells and ships the item.\n4. Check the return window.",
      published: true,
    },
  });
}

main()
  .then(() => console.log("Seed finished."))
  .catch((error) => {
    console.error(error);
    process.exitCode = 1;
  })
  .finally(() => prisma.$disconnect());
