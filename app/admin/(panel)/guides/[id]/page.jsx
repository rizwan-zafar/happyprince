import { notFound } from "next/navigation";
import { prisma } from "@/lib/db";
import { requireAdmin } from "@/lib/auth";
import { saveGuide } from "../../../actions";

export default async function EditGuide({ params, searchParams }) {
  await requireAdmin();
  const { id } = await params;
  const { error } = await searchParams;
  const guide = id === "new" ? {} : await prisma.guide.findUnique({ where: { id: Number(id) || 0 } });
  if (!guide) notFound();
  return (
    <div className="narrow">
      <h1>{guide.id ? "Edit guide" : "Add guide"}</h1>
      {error && <p className="notice bad">{error}</p>}
      <form action={saveGuide} className="form">
        <input type="hidden" name="id" value={guide.id || ""} />
        <label>Title<input name="title" defaultValue={guide.title || ""} required maxLength={191} /></label>
        <label>Short summary<input name="excerpt" defaultValue={guide.excerpt || ""} /></label>
        <label>Text<textarea name="content" rows={14} defaultValue={guide.content || ""} required /></label>
        <label className="check"><input type="checkbox" name="published" defaultChecked={guide.published} /> Published</label>
        <button className="btn">Save guide</button>
      </form>
    </div>
  );
}
