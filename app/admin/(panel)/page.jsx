import Link from "next/link";
import { prisma } from "@/lib/db";
import { requireAdmin } from "@/lib/auth";
import { getMostOpened } from "@/lib/data";
import { formatDate } from "@/lib/utils";
import AdminIcon from "@/components/AdminIcon";

const DAY = 864e5;
const DAYS = 14;

export default async function Dashboard() {
  await requireAdmin();
  const first = new Date();
  first.setHours(0, 0, 0, 0);
  first.setDate(first.getDate() - (DAYS - 1));

  const [products, live, categories, guides, messages, clicks, recentClicks, top, latest, inbox] = await Promise.all([
    prisma.product.count(),
    prisma.product.count({ where: { status: "ACTIVE" } }),
    prisma.category.findMany({ orderBy: { id: "asc" }, include: { _count: { select: { products: true } } } }),
    prisma.guide.count(),
    prisma.contactMessage.count(),
    prisma.productOpen.count({ where: { createdAt: { gte: new Date(Date.now() - 30 * DAY) } } }),
    prisma.productOpen.findMany({ where: { createdAt: { gte: first } }, select: { createdAt: true } }),
    getMostOpened(5),
    prisma.product.findMany({ orderBy: { createdAt: "desc" }, take: 5, include: { category: true } }),
    prisma.contactMessage.findMany({ orderBy: { id: "desc" }, take: 4 }),
  ]);

  const chart = Array.from({ length: DAYS }, (_, i) => {
    const date = new Date(first);
    date.setDate(date.getDate() + i);
    const count = recentClicks.filter((c) => c.createdAt.toDateString() === date.toDateString()).length;
    return { date, count };
  });
  const peak = Math.max(1, ...chart.map((d) => d.count));
  const topMax = Math.max(1, ...top.map((p) => p.openCount));
  const catMax = Math.max(1, ...categories.map((c) => c._count.products));

  const stats = [
    ["Products", products, `${live} shown on site`, "box", "/admin/products"],
    ["Amazon clicks", clicks, "last 30 days", "click", "/admin"],
    ["Categories", categories.length, "in your shop", "tag", "/admin/categories"],
    ["Guides", guides, "written", "book", "/admin/guides"],
    ["Messages", messages, "from visitors", "mail", "/admin/messages"],
  ];

  return (
    <>
      <div className="section-head">
        <div>
          <h1>Dashboard</h1>
          <p className="adm-sub">Here is how your shop is doing.</p>
        </div>
        <Link className="btn" href="/admin/products/new">+ Add product</Link>
      </div>

      <div className="adm-stats">
        {stats.map(([label, value, note, icon, href]) => (
          <Link key={label} href={href} className="adm-stat">
            <i style={{ background: "#ffffff30" }}><AdminIcon name={icon} /></i>
            <div><strong>{value}</strong><span>{label} · {note}</span></div>
          </Link>
        ))}
      </div>

      <div className="adm-row">
        <section className="adm-panel">
          <div className="adm-panel-head"><h2>Amazon clicks</h2><span className="adm-sub">Last {DAYS} days</span></div>
          <div className="adm-chart">
            {chart.map(({ date, count }) => (
              <div key={date.toISOString()} className="adm-col" title={`${formatDate(date)}: ${count} clicks`}>
                <span>{count || ""}</span>
                <div className={count ? "adm-bar" : "adm-bar zero"} style={{ height: count ? `${(count / peak) * 80}%` : 4 }} />
                <span>{date.getDate()}</span>
              </div>
            ))}
          </div>
        </section>
        <section className="adm-panel">
          <div className="adm-panel-head"><h2>Products by category</h2></div>
          <div className="adm-list">
            {categories.map((c) => (
              <div key={c.id}>
                <div className="adm-item"><div><p>{c.name}</p></div><strong>{c._count.products}</strong></div>
                <div className="adm-track"><div style={{ width: `${(c._count.products / catMax) * 100}%` }} /></div>
              </div>
            ))}
          </div>
        </section>
      </div>

      <div className="adm-row">
        <section className="adm-panel">
          <div className="adm-panel-head"><h2>Newest products</h2><Link className="link" href="/admin/products">View all</Link></div>
          <div className="adm-list">
            {latest.map((p) => (
              <div key={p.id} className="adm-item">
                {p.image ? <img className="adm-thumb" src={p.image} alt="" /> : <span className="adm-thumb" />}
                <div><p>{p.title}</p><small>{p.category.name}</small></div>
                <span className={p.status === "ACTIVE" ? "adm-badge" : "adm-badge off"}>{p.status === "ACTIVE" ? "Live" : "Hidden"}</span>
                <Link className="link" href={`/admin/products/${p.id}`}>Edit</Link>
              </div>
            ))}
            {!latest.length && <p className="adm-sub">No products yet.</p>}
          </div>
        </section>
        <section className="adm-panel">
          <div className="adm-panel-head"><h2>Most clicked</h2></div>
          <div className="adm-list">
            {top.map((p) => (
              <div key={p.id}>
                <div className="adm-item"><div><p>{p.title}</p></div><strong>{p.openCount}</strong></div>
                <div className="adm-track"><div style={{ width: `${(p.openCount / topMax) * 100}%` }} /></div>
              </div>
            ))}
            {!top.length && <p className="adm-sub">No clicks yet.</p>}
          </div>
        </section>
      </div>

      <section className="adm-panel">
        <div className="adm-panel-head"><h2>Latest messages</h2><Link className="link" href="/admin/messages">Open inbox</Link></div>
        <div className="adm-list">
          {inbox.map((m) => (
            <div key={m.id} className="adm-item">
              <div><p><strong>{m.name}</strong> — {m.message}</p><small>{m.email} · {formatDate(m.createdAt)}</small></div>
            </div>
          ))}
          {!inbox.length && <p className="adm-sub">No messages yet.</p>}
        </div>
      </section>
    </>
  );
}
