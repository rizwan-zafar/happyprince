import { searchProducts } from "@/lib/data";
import { ProductGrid } from "@/components/ProductCard";
import Pager from "@/components/Pager";

export const metadata = { title: "All products" };

export default async function Products({ searchParams }) {
  const { q: rawQ, page } = await searchParams;
  const q = String(rawQ || "").trim().slice(0, 100);
  const { products, total, pages, current } = await searchProducts({ q, page });
  return (
    <section className="wrap section">
      <h1>{q ? `Results for “${q}”` : "All products"}</h1>
      <p className="muted">{total} {total === 1 ? "product" : "products"}</p>
      <ProductGrid products={products} />
      <Pager path="/products" q={q} current={current} pages={pages} />
    </section>
  );
}
