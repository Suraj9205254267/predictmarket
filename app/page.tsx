"use client";

import { useState } from "react";
import { Logo } from "@/components/dashboard/logo";
import { Button } from "@/components/ui/button";
import { PredictionCard } from "@/components/dashboard/prediction-card";
import { SentimentPanel } from "@/components/dashboard/sentiment-panel";
import { ChartCard } from "@/components/dashboard/chart-card";
import { mockSeries } from "@/lib/mock-data";

const defaultPrediction = {
  expected_return: "6% to 12%",
  confidence: "Medium",
  sentiment_score: 72,
  expert_sentiment: "Bullish",
  key_drivers: ["Strong earnings growth", "Rising commodity prices"],
  risks: ["Regulatory changes", "Global slowdown"],
  reasoning: "AI blended multi-source sentiment and trend signals."
};

export default function HomePage() {
  const [symbol, setSymbol] = useState("RELIANCE");
  const [period, setPeriod] = useState("3M");
  const [prediction, setPrediction] = useState<any>(defaultPrediction);

  async function runPrediction() {
    const res = await fetch("/api/predict", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ symbol, period })
    });
    const data = await res.json();
    setPrediction(data);
  }

  return (
    <main className="mx-auto max-w-7xl space-y-6 p-5">
      <nav className="glass sticky top-3 z-50 flex items-center justify-between rounded-xl px-4 py-3">
        <Logo />
        <a href="/admin" className="text-sm text-primary">Admin Panel</a>
      </nav>

      <section className="glass rounded-2xl p-6">
        <h1 className="text-3xl font-bold">PrEdiCtMarKeT</h1>
        <p className="mt-2 text-white/75">Search stocks or mutual funds for AI-powered probabilistic return analysis.</p>
        <div className="mt-4 flex flex-wrap gap-3">
          <input
            value={symbol}
            onChange={(e) => setSymbol(e.target.value.toUpperCase())}
            list="symbols"
            placeholder="Search symbol"
            className="rounded-lg border border-white/15 bg-black/30 px-3 py-2"
          />
          <datalist id="symbols">
            <option value="RELIANCE" />
            <option value="TCS" />
            <option value="INFY" />
            <option value="AXISBLUECHIP" />
          </datalist>
          <select value={period} onChange={(e) => setPeriod(e.target.value)} className="rounded-lg border border-white/15 bg-black/30 px-3 py-2">
            <option>1M</option><option>3M</option><option>6M</option><option>1Y</option>
          </select>
          <Button onClick={runPrediction}>Analyze</Button>
        </div>
        <p className="mt-4 text-xs text-red-300">This is AI-generated analysis, not financial advice.</p>
      </section>

      <section className="grid gap-4 md:grid-cols-2">
        <PredictionCard prediction={prediction} />
        <SentimentPanel prediction={prediction} />
        <ChartCard data={mockSeries} />
        <div className="glass rounded-xl p-5">
          <h3 className="mb-3 text-lg font-semibold">AI Insights & Risk Factors</h3>
          <p className="text-sm text-white/80">Key drivers: {prediction.key_drivers.join(", ")}</p>
          <p className="mt-2 text-sm text-bearish">Risks: {prediction.risks.join(", ")}</p>
        </div>
      </section>
    </main>
  );
}
