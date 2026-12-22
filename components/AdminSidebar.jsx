"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import AdminIcon from "./AdminIcon";

const LINKS = [
  ["/admin", "Dashboard", "home"],
  ["/admin/products", "Products", "box"],
  ["/admin/categories", "Categories", "tag"],
  ["/admin/guides", "Guides", "book"],
  ["/admin/messages", "Messages", "mail"],
  ["/admin/settings", "Settings", "gear"],
];

export default function AdminSidebar({ logout, messages }) {
  const path = usePathname();
  return (
    <aside className="adm-side">
      <div className="adm-brand"><b>★</b> Happy Prime</div>
      <nav className="adm-menu">
        {LINKS.map(([href, label, icon]) => {
          const on = href === "/admin" ? path === href : path.startsWith(href);
          return (
            <Link key={href} href={href} className={on ? "on" : ""}>
              <AdminIcon name={icon} /> {label}
              {href === "/admin/messages" && messages > 0 && <span className="adm-count">{messages}</span>}
            </Link>
          );
        })}
      </nav>
      <div className="adm-foot">
        <Link href="/" target="_blank"><AdminIcon name="external" /> View site</Link>
        <form action={logout}><button><AdminIcon name="logout" /> Log out</button></form>
      </div>
    </aside>
  );
}
