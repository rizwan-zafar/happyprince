import Link from "next/link";
import { prisma } from "@/lib/db";
import { requireAdmin } from "@/lib/auth";
import ConfirmButton from "@/components/ConfirmButton";
import { deleteGuide } from "../../actions";

export default async function AdminGuides() {
  await requireAdmin();
  const guides = await prisma.guide.findMany({ orderBy: { id: "desc" } });
  return (
    <>
      <div className="section-head"><h1>Guides</h1><Link className="btn" href="/admin/guides/new">Add guide</Link></div>
      {!guides.length && <p className="empty">No guides yet.</p>}
      {guides.map((g) => (
        <div key={g.id} className="list-item section-head">
          <span>{g.title} <span className="muted">{g.published ? "Published" : "Draft"}</span></span>
          <div className="row-actions">
            <Link className="link" href={`/admin/guides/${g.id}`}>Edit</Link>
            <form action={deleteGuide}><input type="hidden" name="id" value={g.id} /><ConfirmButton message={`Delete "${g.title}"?`}>Delete</ConfirmButton></form>
          </div>
        </div>
      ))}
    </>
  );
}
