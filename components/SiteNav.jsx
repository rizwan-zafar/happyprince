"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function SiteNav({ categories }) {
  const path = usePathname();
  const links = [["/products", "All products"], ...categories.map((c) => [`/categories/${c.slug}`, c.name]), ["/guides", "Guides"]];
  return (
    <nav className="wrap nav" aria-label="Main">
      {links.map(([href, label]) => {
        const on = path === href || (href === "/guides" && path.startsWith("/guides/"));
        return <Link key={href} href={href} className={on ? "on" : undefined} aria-current={on ? "page" : undefined}>{label}</Link>;
      })}
    </nav>
  );
}
