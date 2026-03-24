import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET(req: Request) {
  const query = new URL(req.url).searchParams.get("q") ?? "";
  const results = await prisma.asset.findMany({
    where: {
      OR: [{ symbol: { contains: query, mode: "insensitive" } }, { name: { contains: query, mode: "insensitive" } }]
    },
    take: 8
  });
  return NextResponse.json(results);
}
