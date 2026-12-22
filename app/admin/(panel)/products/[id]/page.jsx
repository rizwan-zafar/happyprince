import { notFound } from "next/navigation";
import { prisma } from "@/lib/db";
import { requireAdmin } from "@/lib/auth";
import { CURRENCIES } from "@/lib/utils";
import { saveProduct } from "../../../actions";

export default async function EditProduct({ params, searchParams }) {
  await requireAdmin();
  const { id } = await params;
  const { error } = await searchParams;
  const product = id === "new" ? {} : await prisma.product.findUnique({ where: { id: Number(id) || 0 } });
  if (!product) notFound();
  const categories = await prisma.category.findMany({ orderBy: { id: "asc" } });
  return (
    <div className="narrow">
      <h1>{product.id ? "Edit product" : "Add product"}</h1>
      {error && <p className="notice bad">{error}</p>}
      <form action={saveProduct} className="form">
        <input type="hidden" name="id" value={product.id || ""} />
        <label>Title<input name="title" defaultValue={product.title || ""} required maxLength={300} /></label>
        <label>Category
          <select name="categoryId" defaultValue={product.categoryId || categories[0]?.id}>
            {categories.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
          </select>
        </label>
        <label>Amazon link (your affiliate link)<input type="url" name="affiliateUrl" defaultValue={product.affiliateUrl || ""} required /></label>
        <label>Price (optional)<input type="number" step="0.01" min="0" name="price" defaultValue={product.price ? String(product.price) : ""} /></label>
        <label>Currency
          <select name="currency" defaultValue={product.currency || "USD"}>{CURRENCIES.map((c) => <option key={c}>{c}</option>)}</select>
        </label>
        <label>Upload photo<input type="file" name="imageFile" accept="image/jpeg,image/png,image/webp,image/gif" /></label>
        <label>Or photo link<input name="imageUrl" defaultValue={product.image || ""} /></label>
        <label>Description<textarea name="description" rows={6} defaultValue={product.description || ""} /></label>
        <label className="check"><input type="checkbox" name="active" defaultChecked={product.status !== "INACTIVE"} /> Show on the website</label>
        <button className="btn">Save product</button>
      </form>
    </div>
  );
}
