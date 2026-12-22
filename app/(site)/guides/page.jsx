import Link from "next/link";
import { prisma } from "@/lib/db";

export const metadata = { title: "Guides" };

export default async function Guides() {
  const guides = await prisma.guide.findMany({ where: { published: true }, orderBy: { createdAt: "desc" } });
  return (
    <section className="wrap section narrow">
      <h1>Guides</h1>
      {!guides.length && <p className="empty">No guides yet.</p>}
      {guides.map((g) => (
        <article key={g.id} className="list-item">
          <h2><Link href={`/guides/${g.slug}`}>{g.title}</Link></h2>
          {g.excerpt && <p>{g.excerpt}</p>}
        </article>
      ))}
    </section>
  );
}
