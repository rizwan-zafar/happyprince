import Link from "next/link";
import { formatPrice } from "@/lib/utils";

export function ProductImage({ product, className = "" }) {
  return (
    <div className={`thumb ${className}`}>
      {product.image ? <img src={product.image} alt={product.title} loading="lazy" /> : <span>No photo yet</span>}
    </div>
  );
}

export default function ProductCard({ product }) {
  const price = formatPrice(product.price, product.currency);
  const href = `/products/${product.slug}`;
  // Your own uploaded photos are shown whole; linked photos fill the frame.
  const uploaded = product.image?.startsWith("/uploads/");
  return (
    <article className={uploaded ? "card pcard whole" : "card pcard"}>
      <div className="pcard-media">
        <Link href={href} tabIndex={-1} aria-hidden="true"><ProductImage product={product} /></Link>
        <span className="pcard-chip">{product.category.name}</span>
        <Link className="pcard-view" href={href}>View details</Link>
      </div>
      <div className="card-body">
        <h3><Link href={href}>{product.title}</Link></h3>
        {product.description && <p className="pcard-text">{product.description}</p>}
        {price ? <p className="pcard-price">{price}</p> : <p className="pcard-price none">See price on Amazon</p>}
        <a className="btn pcard-buy" href={`/go/${product.id}`} target="_blank" rel="sponsored nofollow noopener">
          View on Amazon <span aria-hidden="true">→</span>
        </a>
      </div>
    </article>
  );
}

export function ProductGrid({ products }) {
  if (!products.length) return <p className="empty">Nothing here yet.</p>;
  return <div className="grid">{products.map((p) => <ProductCard key={p.id} product={p} />)}</div>;
}
