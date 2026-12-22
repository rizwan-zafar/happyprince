// Swaps the old sample listings for the starter catalogue. Your own products are not touched.
import { prisma } from "../lib/db.js";
import { loadCatalog } from "../prisma/catalog.js";

try {
  process.loadEnvFile();
} catch {
  // variables already provided by the environment
}

try {
  const removed = await prisma.product.deleteMany({ where: { image: { startsWith: "/samples/" } } });
  const added = await loadCatalog(prisma);
  console.log(`Removed ${removed.count} sample products, added ${added} products.`);
} catch (error) {
  console.error(error);
  process.exitCode = 1;
} finally {
  await prisma.$disconnect();
}
