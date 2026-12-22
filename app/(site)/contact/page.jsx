import { getSettings } from "@/lib/data";
import { sendMessage } from "./actions";

export const metadata = { title: "Contact" };

export default async function Contact({ searchParams }) {
  const { sent, error } = await searchParams;
  const { contactEmail } = await getSettings();
  return (
    <section className="wrap section narrow">
      <h1>Contact us</h1>
      <p>Email {contactEmail} or use the form.</p>
      {sent && <p className="notice">Thank you, your message was sent.</p>}
      {error && <p className="notice bad">Please fill in your name, a valid email and a message.</p>}
      <form action={sendMessage} className="form">
        <label>Name<input name="name" required maxLength={100} /></label>
        <label>Email<input type="email" name="email" required maxLength={150} /></label>
        <label>Message<textarea name="message" rows={6} required maxLength={3000} /></label>
        <input name="website" className="trap" tabIndex={-1} autoComplete="off" />
        <button className="btn">Send message</button>
      </form>
    </section>
  );
}
