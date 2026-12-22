import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { activeWhere, getSettings } from "@/lib/data";
import { withAmazonTag } from "@/lib/utils";

export async function GET(request, { params }) {
  const id = Number((await params).id);
  const product = Number.isInteger(id) && id > 0 ? await prisma.product.findFirst({ where: { id, ...activeWhere } }) : null;
  if (!product) return new NextResponse("Product not found", { status: 404 });
  const bot = /bot|crawl|spider|preview/i.test(request.headers.get("user-agent") || "");
  if (!bot) await prisma.productOpen.create({ data: { productId: product.id } });
  const { amazonTag } = await getSettings();
  return NextResponse.redirect(withAmazonTag(product.affiliateUrl, amazonTag), 302);
}
