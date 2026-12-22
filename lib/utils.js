export function slugify(text) {
  return String(text)
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80) || "item";
}

export async function uniqueSlug(model, text, excludeId) {
  const base = slugify(text);
  let slug = base;
  for (let n = 2; ; n++) {
    const found = await model.findUnique({ where: { slug }, select: { id: true } });
    if (!found || found.id === excludeId) return slug;
    slug = `${base}-${n}`;
  }
}

export const CURRENCIES = ["USD", "GBP", "EUR", "CAD", "PKR"];

export function formatPrice(price, currency) {
  if (price === null || price === undefined) return null;
  return new Intl.NumberFormat("en-US", { style: "currency", currency }).format(Number(price));
}

export function formatDate(date) {
  return new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "short", year: "numeric" }).format(date);
}

export function isHttpUrl(value) {
  try {
    return ["http:", "https:"].includes(new URL(value).protocol);
  } catch {
    return false;
  }
}

// Adds the site's Amazon tracking tag to amazon.* links that have none.
export function withAmazonTag(url, tag) {
  try {
    const u = new URL(url);
    if (tag && /(^|\.)amazon\.[a-z.]+$/.test(u.hostname) && !u.searchParams.has("tag")) u.searchParams.set("tag", tag);
    return u.toString();
  } catch {
    return url;
  }
}
