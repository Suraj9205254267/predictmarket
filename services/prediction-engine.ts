import OpenAI from "openai";
import { mockExpert, mockNews, mockSocial } from "@/lib/mock-data";
import { confidenceBand } from "@/lib/utils";

const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

type PredictInput = {
  symbol: string;
  period: "1M" | "3M" | "6M" | "1Y";
  weights: { news: number; experts: number; social: number; market: number };
  mode: "mock" | "live";
};

export async function buildPrediction(input: PredictInput) {
  const news = mockNews.reduce((s, n) => s + n.sentiment, 0) / mockNews.length;
  const experts = mockExpert.reduce((s, n) => s + n.score, 0) / mockExpert.length;
  const social = mockSocial.reduce((s, n) => s + n.sentiment, 0) / mockSocial.length;
  const market = 65;

  const weighted =
    (news * input.weights.news + experts * input.weights.experts + social * input.weights.social + market * input.weights.market) /
    100;

  const low = Math.max(-15, Math.round((weighted - 50) / 4));
  const high = Math.min(25, low + 6);

  const fallback = {
    expected_return: `${low}% to ${high}%`,
    confidence: confidenceBand(weighted),
    sentiment_score: Math.round(weighted),
    expert_sentiment: experts > 60 ? "Bullish" : "Neutral",
    key_drivers: ["Strong earnings growth", "Institutional inflows"],
    risks: ["Regulatory changes", "Global slowdown"],
    reasoning:
      "Signals are blended across news, expert commentary, social chatter, and market trend with weighted scoring."
  };

  if (!process.env.OPENAI_API_KEY || input.mode === "mock") return fallback;

  try {
    const response = await client.responses.create({
      model: "gpt-4.1-mini",
      input: `Return strict JSON prediction for ${input.symbol} (${input.period}). Score=${weighted}.`,
      text: { format: { type: "json_object" } }
    });

    return JSON.parse(response.output_text);
  } catch {
    return fallback;
  }
}
