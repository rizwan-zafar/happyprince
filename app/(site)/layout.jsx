import Link from "next/link";
import { getCategories, getSettings } from "@/lib/data";
import SiteNav from "@/components/SiteNav";

export const dynamic = "force-dynamic";

export default async function SiteLayout({ children }) {
  const [categories, settings] = await Promise.all([getCategories(), getSettings()]);
  return (
    <>
      <header className="header">
        <div className="wrap header-row">
          <Link href="/" className="logo brand">
            <span className="logo-mark">★</span>
            <span className="brand-text">
              <span>Happy Prime <em>Store</em></span>
              <small>Smart picks, happy home</small>
            </span>
          </Link>
          <form action="/products" className="search">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7" /><path d="M20 20l-3.5-3.5" /></svg>
            <input type="search" name="q" placeholder="Search kettles, headphones, backpacks…" aria-label="Search products" />
            <button>Search</button>
          </form>
        </div>
        <SiteNav categories={categories.map((c) => ({ id: c.id, name: c.name, slug: c.slug }))} />
      </header>
      <main>{children}</main>
      <footer className="footer">
        <div className="wrap footer-grid">
          <div>
            <p className="logo">Happy Prime <em>Store</em></p>
            <p>{settings.footerText}</p>
          </div>
          <div>
            <h4>Shop</h4>
            {categories.map((c) => <Link key={c.id} href={`/categories/${c.slug}`}>{c.name}</Link>)}
          </div>
          <div>
            <h4>About</h4>
            <Link href="/about">How we work</Link>
            <Link href="/affiliate-disclosure">Affiliate disclosure</Link>
            <Link href="/privacy">Privacy policy</Link>
            <Link href="/contact">Contact</Link>
          </div>
        </div>
        <p className="wrap fine">As an Amazon Associate we earn from qualifying purchases. © {new Date().getFullYear()} Happy Prime Store. Powered by <a href="https://mayonity.com/" target="_blank" rel="noopener" style={{ display: "inline", color: "var(--gold)", fontWeight: 600, textDecoration: "underline" }}>Mayonity</a>.</p>
      </footer>
    </>
  );
}
