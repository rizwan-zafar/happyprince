import { prisma } from "@/lib/db";
import { requireAdmin } from "@/lib/auth";
import ConfirmButton from "@/components/ConfirmButton";
import { formatDate } from "@/lib/utils";
import { deleteMessage } from "../../actions";

export default async function Messages() {
  await requireAdmin();
  const messages = await prisma.contactMessage.findMany({ orderBy: { id: "desc" } });
  return (
    <div className="narrow">
      <h1>Messages</h1>
      {!messages.length && <p className="empty">No messages yet.</p>}
      {messages.map((m) => (
        <article key={m.id} className="list-item">
          <p><strong>{m.name}</strong> · {m.email} · <span className="muted">{formatDate(m.createdAt)}</span></p>
          <p className="prose">{m.message}</p>
          <form action={deleteMessage}><input type="hidden" name="id" value={m.id} /><ConfirmButton message="Delete this message?">Delete</ConfirmButton></form>
        </article>
      ))}
    </div>
  );
}
