import { getSettings } from "@/lib/data";

export const metadata = { title: "Privacy policy" };

export default async function Privacy() {
  const { contactEmail } = await getSettings();
  return (
    <section className="wrap section narrow">
      <h1>Privacy policy</h1>
      <h2>What we store</h2>
      <p>When a product link is opened we record which product and the time, with no name or IP address. If you send the contact form, we keep your name, email and message so we can reply.</p>
      <h2>Cookies</h2>
      <p>Visitors get no cookies from this site. Only the site owner’s admin login uses one.</p>
      <h2>Amazon</h2>
      <p>Once you follow a link to Amazon, Amazon’s own privacy policy and cookies apply.</p>
      <h2>Contact</h2>
      <p>To ask for your message to be removed, write to {contactEmail}.</p>
    </section>
  );
}
