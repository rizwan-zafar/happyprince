import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { randomBytes } from "node:crypto";

const TYPES = { "image/jpeg": ".jpg", "image/png": ".png", "image/webp": ".webp", "image/gif": ".gif" };

export async function saveImage(file) {
  const ext = TYPES[file.type];
  if (!ext) return { error: "Photo must be a JPG, PNG, WEBP or GIF" };
  if (file.size > 5 * 1024 * 1024) return { error: "Photo is larger than 5 MB" };
  const dir = path.resolve(process.env.UPLOAD_DIR || path.join(process.cwd(), "public", "uploads"));
  await mkdir(dir, { recursive: true });
  const name = `${Date.now()}-${randomBytes(4).toString("hex")}${ext}`;
  await writeFile(path.join(dir, name), Buffer.from(await file.arrayBuffer()));
  return { url: `/uploads/${name}` };
}
