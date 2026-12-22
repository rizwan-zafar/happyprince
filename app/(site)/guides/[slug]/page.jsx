import { notFound } from "next/navigation";
import { prisma } from "@/lib/db";
import { formatDate } from "@/lib/utils";

export default async function Guide({ params }) {
  const { slug } = await params;
  const guide = await prisma.guide.findFirst({ where: { slug, published: true } });
  if (!guide) notFound();
  return (
    <article className="wrap section narrow">
      <h1>{guide.title}</h1>
      <p className="muted">{formatDate(guide.createdAt)}</p>
      <div className="prose">{guide.content}</div>
    </article>
  );
}
