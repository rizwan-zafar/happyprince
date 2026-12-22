"use server";

import { revalidatePath } from "next/cache";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/db";
import { requireAdmin, signAdminToken, verifyPassword, SESSION_COOKIE, sessionCookieOptions } from "@/lib/auth";
import { saveImage } from "@/lib/upload";
import { CURRENCIES, isHttpUrl, uniqueSlug } from "@/lib/utils";

const text = (formData, name, max = 191) => String(formData.get(name) || "").trim().slice(0, max);
const fail = (path, message) => redirect(`${path}?error=${encodeURIComponent(message)}`);
const failures = new Map();

export async function login(formData) {
  const email = text(formData, "email").toLowerCase();
  const password = String(formData.get("password") || "");
  const entry = failures.get(email);
  if (entry && entry.count >= 5 && Date.now() - entry.at < 15 * 60 * 1000) fail("/admin/login", "Too many tries. Wait 15 minutes.");
  const admin = await prisma.admin.findUnique({ where: { email } });
  if (!admin || !(await verifyPassword(password, admin.password))) {
    failures.set(email, { count: (entry?.count || 0) + 1, at: Date.now() });
    fail("/admin/login", "Wrong email or password");
  }
  failures.delete(email);
  (await cookies()).set(SESSION_COOKIE, signAdminToken(admin), sessionCookieOptions);
  redirect("/admin");
}

export async function logout() {
  (await cookies()).delete(SESSION_COOKIE);
  redirect("/admin/login");
}

export async function saveProduct(formData) {
  await requireAdmin();
  const id = Number(formData.get("id")) || null;
  const back = `/admin/products/${id || "new"}`;
  const title = text(formData, "title", 300);
  const affiliateUrl = text(formData, "affiliateUrl", 2000);
  const categoryId = Number(formData.get("categoryId"));
  const priceText = text(formData, "price", 20);
  const price = priceText === "" ? null : Number(priceText);
  const currency = CURRENCIES.includes(formData.get("currency")) ? formData.get("currency") : "USD";
  if (!title || !categoryId) fail(back, "Title and category are required");
  if (!isHttpUrl(affiliateUrl)) fail(back, "Amazon link must start with http:// or https://");
  if (price !== null && !(price >= 0 && price < 100000000)) fail(back, "Price is not a valid number");

  let image = text(formData, "imageUrl", 1000) || null;
  if (image && !image.startsWith("/") && !isHttpUrl(image)) fail(back, "Photo link is not valid");
  const file = formData.get("imageFile");
  if (file && typeof file !== "string" && file.size > 0) {
    const saved = await saveImage(file);
    if (saved.error) fail(back, saved.error);
    image = saved.url;
  }

  const data = {
    title,
    affiliateUrl,
    categoryId,
    price,
    currency,
    image,
    description: text(formData, "description", 10000) || null,
    status: formData.get("active") ? "ACTIVE" : "INACTIVE",
  };
  if (id) await prisma.product.update({ where: { id }, data });
  else await prisma.product.create({ data: { ...data, slug: await uniqueSlug(prisma.product, title) } });
  revalidatePath("/", "layout");
  redirect("/admin/products");
}

export async function deleteProduct(formData) {
  await requireAdmin();
  await prisma.product.delete({ where: { id: Number(formData.get("id")) } });
  revalidatePath("/", "layout");
}

export async function saveCategory(formData) {
  await requireAdmin();
  const id = Number(formData.get("id")) || null;
  const name = text(formData, "name", 80);
  if (!name) fail("/admin/categories", "Name is required");
  const data = { name, description: text(formData, "description", 1000) || null, status: formData.get("active") ? "ACTIVE" : "INACTIVE" };
  if (id) await prisma.category.update({ where: { id }, data });
  else await prisma.category.create({ data: { ...data, slug: await uniqueSlug(prisma.category, name) } });
  revalidatePath("/", "layout");
  redirect("/admin/categories");
}

export async function deleteCategory(formData) {
  await requireAdmin();
  const id = Number(formData.get("id"));
  if (await prisma.product.count({ where: { categoryId: id } })) fail("/admin/categories", "Move or delete its products first");
  await prisma.category.delete({ where: { id } });
  revalidatePath("/", "layout");
}

export async function saveGuide(formData) {
  await requireAdmin();
  const id = Number(formData.get("id")) || null;
  const title = text(formData, "title");
  const content = text(formData, "content", 50000);
  if (!title || !content) fail(`/admin/guides/${id || "new"}`, "Title and text are required");
  const data = { title, content, excerpt: text(formData, "excerpt", 500) || null, published: Boolean(formData.get("published")) };
  if (id) await prisma.guide.update({ where: { id }, data });
  else await prisma.guide.create({ data: { ...data, slug: await uniqueSlug(prisma.guide, title) } });
  revalidatePath("/", "layout");
  redirect("/admin/guides");
}

export async function deleteGuide(formData) {
  await requireAdmin();
  await prisma.guide.delete({ where: { id: Number(formData.get("id")) } });
  revalidatePath("/", "layout");
}

export async function deleteMessage(formData) {
  await requireAdmin();
  await prisma.contactMessage.delete({ where: { id: Number(formData.get("id")) } });
  revalidatePath("/admin/messages");
}

export async function saveSettings(formData) {
  await requireAdmin();
  const data = {
    tagline: text(formData, "tagline"),
    footerText: text(formData, "footerText", 1000),
    contactEmail: text(formData, "contactEmail"),
    amazonTag: text(formData, "amazonTag", 60),
  };
  await prisma.siteSettings.upsert({ where: { id: 1 }, update: data, create: { id: 1, ...data } });
  revalidatePath("/", "layout");
  redirect("/admin/settings?saved=1");
}
