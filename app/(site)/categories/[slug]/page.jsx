import { notFound } from "next/navigation";
import { prisma } from "@/lib/db";
import { searchProducts } from "@/lib/data";
import { ProductGrid } from "@/components/ProductCard";
import Pager from "@/components/Pager";

const find = (slug) => prisma.category.findFirst({ where: { slug, status: "ACTIVE" } });

export async function generateMetadata({ params }) {
  const category = await find((await params).slug);
  return { title: category?.name || "Not found" };
}

export default async function Category({ params, searchParams }) {
  const category = await find((await params).slug);
  if (!category) notFound();
  const { products, pages, current } = await searchProducts({ categoryId: category.id, page: (await searchParams).page });
  return (
    <section className="wrap section">
      <h1>{category.name}</h1>
      {category.description && <p className="muted">{category.description}</p>}
      <ProductGrid products={products} />
      <Pager path={`/categories/${category.slug}`} current={current} pages={pages} />
    </section>
  );
}
