import { prisma } from "@/lib/db";
import { requireAdmin } from "@/lib/auth";
import ConfirmButton from "@/components/ConfirmButton";
import { deleteCategory, saveCategory } from "../../actions";

function CategoryForm({ category = {} }) {
  return (
    <form action={saveCategory} className="form">
      <input type="hidden" name="id" value={category.id || ""} />
      <label>Name<input name="name" defaultValue={category.name || ""} required maxLength={80} /></label>
      <label>Description<input name="description" defaultValue={category.description || ""} /></label>
      <label className="check"><input type="checkbox" name="active" defaultChecked={category.status !== "INACTIVE"} /> Show on the website</label>
      <button className="btn">{category.id ? "Save" : "Add category"}</button>
    </form>
  );
}

export default async function AdminCategories({ searchParams }) {
  await requireAdmin();
  const { error } = await searchParams;
  const categories = await prisma.category.findMany({ orderBy: { id: "asc" }, include: { _count: { select: { products: true } } } });
  return (
    <div className="narrow">
      <h1>Categories</h1>
      {error && <p className="notice bad">{error}</p>}
      {categories.map((c) => (
        <details key={c.id} className="list-item">
          <summary>{c.name} <span className="muted">({c._count.products} products)</span></summary>
          <CategoryForm category={c} />
          <form action={deleteCategory}><input type="hidden" name="id" value={c.id} /><ConfirmButton message={`Delete "${c.name}"?`}>Delete category</ConfirmButton></form>
        </details>
      ))}
      <h2>New category</h2>
      <CategoryForm />
    </div>
  );
}
