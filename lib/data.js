import { prisma } from "@/lib/db";

export const activeWhere = { status: "ACTIVE", category: { status: "ACTIVE" } };

export const DEFAULT_SETTINGS = {
  tagline: "Smart picks for a happier home and everyday life.",
  footerText: "Happy Prime Store gathers useful products in one place and links you to Amazon to buy them.",
  contactEmail: "hello@happyprince.local",
  amazonTag: "",
};

export async function getSettings() {
  const row = await prisma.siteSettings.findUnique({ where: { id: 1 } });
  return row || { id: 1, ...DEFAULT_SETTINGS };
}

export function getCategories() {
  return prisma.category.findMany({
    where: { status: "ACTIVE" },
    orderBy: { id: "asc" },
    include: { _count: { select: { products: { where: { status: "ACTIVE" } } } } },
  });
}

export function getRecent(take = 8) {
  return prisma.product.findMany({ where: activeWhere, orderBy: [{ createdAt: "desc" }, { id: "desc" }], take, include: { category: true } });
}

export async function getMostOpened(take = 4) {
  const since = new Date(Date.now() - 30 * 24 * 60 * 60 * 1000);
  const rows = await prisma.productOpen.groupBy({
    by: ["productId"],
    where: { createdAt: { gte: since }, product: activeWhere },
    _count: { productId: true },
    orderBy: { _count: { productId: "desc" } },
    take,
  });
  const products = await prisma.product.findMany({ where: { id: { in: rows.map((r) => r.productId) } }, include: { category: true } });
  return rows.map((r) => ({ ...products.find((p) => p.id === r.productId), openCount: r._count.productId }));
}

export async function searchProducts({ q = "", categoryId, page = 1, perPage = 12 }) {
  const where = { ...activeWhere };
  if (categoryId) where.categoryId = categoryId;
  if (q) where.OR = [{ title: { contains: q } }, { description: { contains: q } }];
  const total = await prisma.product.count({ where });
  const pages = Math.max(1, Math.ceil(total / perPage));
  const current = Math.min(Math.max(1, Number.parseInt(page, 10) || 1), pages);
  const products = await prisma.product.findMany({
    where,
    orderBy: [{ createdAt: "desc" }, { id: "desc" }],
    skip: (current - 1) * perPage,
    take: perPage,
    include: { category: true },
  });
  return { products, total, pages, current };
}
