import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { encodeSecret, maskSecret } from "@/lib/crypto";

export async function GET() {
  const list = await prisma.dataSource.findMany({ orderBy: { createdAt: "desc" } });
  return NextResponse.json(list.map((it) => ({ ...it, apiKeyEnc: maskSecret(it.apiKeyEnc) })));
}

export async function POST(req: Request) {
  const body = await req.json();
  const created = await prisma.dataSource.create({
    data: {
      name: body.name,
      kind: body.kind,
      baseUrl: body.baseUrl,
      apiKeyEnc: encodeSecret(body.apiKey || ""),
      mode: body.mode || "mock",
      isActive: true
    }
  });
  return NextResponse.json(created);
}
