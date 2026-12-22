"use server";

import { redirect } from "next/navigation";
import { prisma } from "@/lib/db";

export async function sendMessage(formData) {
  const field = (name, max) => String(formData.get(name) || "").trim().slice(0, max);
  if (field("website", 100)) redirect("/contact?sent=1"); // honeypot for bots
  const name = field("name", 100);
  const email = field("email", 150);
  const message = field("message", 3000);
  if (!name || !message || !/^\S+@\S+\.\S+$/.test(email)) redirect("/contact?error=1");
  await prisma.contactMessage.create({ data: { name, email, message } });
  redirect("/contact?sent=1");
}
