import Link from "next/link";
import { getCategories, getRecent, getMostOpened, getSettings } from "@/lib/data";
import ProductCard, { ProductGrid } from "@/components/ProductCard";

export default async function Home() {
  const [settings, categories, recent, popular] = await Promise.all([getSettings(), getCategories(), getRecent(8), getMostOpened(4)]);
  return (
    <>
      <section className="hero">
        <div className="wrap">
          <p className="pill">A happier way to shop</p>
          <h1>{settings.tagline}</h1>
          <p>A short list of useful things in each area. Every button takes you to the Amazon page, where you check the details and buy.</p>
          <div className="hero-actions">
            <Link className="btn" href="/products">Browse everything</Link>
            <Link className="btn ghost light" href="#categories">Browse categories</Link>
          </div>
        </div>
      </section>

      <section className="wrap section" id="categories">
        <h2>Shop by category</h2>
        <div className="tiles">
          {categories.map((c) => (
            <Link key={c.id} href={`/categories/${c.slug}`} className="tile">
              <strong>{c.name}</strong>
              <span>{c._count.products} {c._count.products === 1 ? "product" : "products"}</span>
            </Link>
          ))}
        </div>
      </section>

      <section className="wrap section">
        <div className="section-head"><h2>Recently added</h2><Link className="link" href="/products">See all</Link></div>
        <ProductGrid products={recent} />
      </section>

      {popular.length > 0 && (
        <section className="wrap section">
          <h2>Opened most this month</h2>
          <p className="muted">Counted from visits on this site over the last 30 days.</p>
          <div className="grid">{popular.map((p) => <ProductCard key={p.id} product={p} />)}</div>
        </section>
      )}

      <section className="band">
        <div className="wrap three">
          <div><h3>Chosen by hand</h3><p>Products are added one at a time. We do not claim to have tested them.</p></div>
          <div><h3>Open about money</h3><p>We may earn a commission when you buy through our links.</p></div>
          <div><h3>Same price for you</h3><p>The commission comes from Amazon. Using our link adds nothing to what you pay.</p></div>
        </div>
      </section>
    </>
  );
}
