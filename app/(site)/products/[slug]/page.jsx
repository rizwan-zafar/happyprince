import Link from "next/link";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/db";
import { activeWhere } from "@/lib/data";
import { ProductGrid, ProductImage } from "@/components/ProductCard";
import { formatDate, formatPrice } from "@/lib/utils";

const find = (slug) => prisma.product.findFirst({ where: { slug, ...activeWhere }, include: { category: true } });

export async function generateMetadata({ params }) {
  const p = await find((await params).slug);
  return p ? { title: p.title, description: p.description?.slice(0, 160) } : { title: "Not found" };
}

export default async function Product({ params }) {
  const product = await find((await params).slug);
  if (!product) notFound();
  const related = await prisma.product.findMany({
    where: { ...activeWhere, categoryId: product.categoryId, id: { not: product.id } },
    orderBy: { createdAt: "desc" },
    take: 4,
    include: { category: true },
  });
  const price = formatPrice(product.price, product.currency);
  return (
    <section className="wrap section">
      <p className="muted"><Link href="/">Home</Link> / <Link href={`/categories/${product.category.slug}`}>{product.category.name}</Link></p>
      <div className="detail">
        <ProductImage product={product} className="large" />
        <div>
          <h1 className="detail-title">{product.title}</h1>
          {price && <><p className="price big">{price}</p><p className="muted">Price noted {formatDate(product.updatedAt)}. Amazon has the current price.</p></>}
          {product.description && <p className="prose">{product.description}</p>}
          <a className="btn" href={`/go/${product.id}`} target="_blank" rel="sponsored nofollow noopener">View on Amazon</a>
          <p className="muted small">We may earn a commission if you buy, at no extra cost to you.</p>
        </div>
      </div>
      {related.length > 0 && <><h2>More in {product.category.name}</h2><ProductGrid products={related} /></>}
    </section>
  );
}
