import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function PUT(req: Request) {
  const body = await req.json();
  const config = await prisma.appConfig.update({
    where: { id: "singleton" },
    data: {
      disclaimer: body.disclaimer,
      homepageHeroText: body.homepageHeroText
    }
  });
  return NextResponse.json(config);
}
