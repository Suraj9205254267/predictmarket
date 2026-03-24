import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function PUT(req: Request) {
  const body = await req.json();
  const data = {
    weightNews: Number(body.weightNews),
    weightExperts: Number(body.weightExperts),
    weightSocial: Number(body.weightSocial),
    weightMarketData: Number(body.weightMarketData),
    predictionEnabled: !!body.predictionEnabled,
    sentimentEnabled: !!body.sentimentEnabled,
    socialEnabled: !!body.socialEnabled,
    autoRefreshEnabled: !!body.autoRefreshEnabled,
    autoRefreshMinutes: Number(body.autoRefreshMinutes || 30),
    themeMode: body.themeMode || "dark",
    primaryColor: body.primaryColor || "#3B82F6",
    bullishColor: body.bullishColor || "#00FFB2",
    bearishColor: body.bearishColor || "#FF4D4D"
  };

  const config = await prisma.appConfig.upsert({ where: { id: "singleton" }, update: data, create: { id: "singleton", ...data } });
  return NextResponse.json(config);
}
