import { requireAdmin } from "@/lib/auth";
import { prisma } from "@/lib/db";
import AdminSidebar from "@/components/AdminSidebar";
import { logout } from "../actions";
import "../admin.css";

export const dynamic = "force-dynamic";
export const metadata = { title: "Admin", robots: { index: false } };

export default async function AdminLayout({ children }) {
  await requireAdmin();
  const messages = await prisma.contactMessage.count();
  return (
    <div className="adm">
      <AdminSidebar logout={logout} messages={messages} />
      <main className="adm-main">{children}</main>
    </div>
  );
}
