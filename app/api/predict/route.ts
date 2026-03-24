import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { buildPrediction } from "@/services/prediction-engine";

const schema = z.object({ symbol: z.string().min(1), period: z.enum(["1M", "3M", "6M", "1Y"]) });

export async function POST(req: Request) {
  const body = schema.parse(await req.json());
  const config = await prisma.appConfig.findUnique({ where: { id: "singleton" } });

  if (!config?.predictionEnabled) {
    return NextResponse.json({ error: "Prediction engine disabled by admin." }, { status: 403 });
  }

  const prediction = await buildPrediction({
    symbol: body.symbol,
    period: body.period,
    weights: {
      news: config.weightNews,
      experts: config.weightExperts,
      social: config.weightSocial,
      market: config.weightMarketData
    },
    mode: "mock"
  });

  await prisma.prediction.create({
    data: {
      symbol: body.symbol,
      period: body.period,
      expectedReturn: prediction.expected_return,
      confidence: prediction.confidence,
      sentimentScore: prediction.sentiment_score,
      expertSentiment: prediction.expert_sentiment,
      keyDrivers: prediction.key_drivers,
      risks: prediction.risks,
      reasoning: prediction.reasoning,
      sourceMode: "mock"
    }
  });

  return NextResponse.json(prediction);
}
