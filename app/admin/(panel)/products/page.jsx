import Link from "next/link";
import { prisma } from "@/lib/db";
import { requireAdmin } from "@/lib/auth";
import { formatPrice } from "@/lib/utils";
import ConfirmButton from "@/components/ConfirmButton";
import { deleteProduct } from "../../actions";

export default async function AdminProducts() {
  await requireAdmin();
  const products = await prisma.product.findMany({ orderBy: { id: "desc" }, include: { category: true } });
  return (
    <>
      <div className="section-head"><div><h1>Products</h1><p className="adm-sub">{products.length} in total</p></div><Link className="btn" href="/admin/products/new">+ Add product</Link></div>
      <div className="table-wrap">
        <table className="table">
          <thead><tr><th>Title</th><th>Category</th><th>Price</th><th>Status</th><th>Actions</th></tr></thead>
          <tbody>
            {products.map((p) => (
              <tr key={p.id}>
                <td><div className="adm-cell">{p.image ? <img className="adm-thumb" src={p.image} alt="" loading="lazy" /> : <span className="adm-thumb" />}<span>{p.title}</span></div></td>
                <td>{p.category.name}</td>
                <td>{formatPrice(p.price, p.currency) || "-"}</td>
                <td><span className={p.status === "ACTIVE" ? "adm-badge" : "adm-badge off"}>{p.status === "ACTIVE" ? "Live" : "Hidden"}</span></td>
                <td>
                  <div className="row-actions">
                    <Link className="link" href={`/admin/products/${p.id}`}>Edit</Link>
                    <form action={deleteProduct}><input type="hidden" name="id" value={p.id} /><ConfirmButton message={`Delete "${p.title}"?`}>Delete</ConfirmButton></form>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}
