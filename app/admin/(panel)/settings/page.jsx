import { requireAdmin } from "@/lib/auth";
import { getSettings } from "@/lib/data";
import { saveSettings } from "../../actions";

export default async function Settings({ searchParams }) {
  await requireAdmin();
  const { saved } = await searchParams;
  const s = await getSettings();
  return (
    <div className="narrow">
      <h1>Settings</h1>
      {saved && <p className="notice">Saved.</p>}
      <form action={saveSettings} className="form">
        <label>Home page headline<input name="tagline" defaultValue={s.tagline} required maxLength={191} /></label>
        <label>Footer text<textarea name="footerText" rows={3} defaultValue={s.footerText} /></label>
        <label>Contact email<input type="email" name="contactEmail" defaultValue={s.contactEmail} required /></label>
        <label>Amazon tracking tag (added to Amazon links that have none)<input name="amazonTag" defaultValue={s.amazonTag} placeholder="yourtag-20" /></label>
        <button className="btn">Save settings</button>
      </form>
    </div>
  );
}
