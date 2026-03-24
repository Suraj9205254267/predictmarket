import { Card } from "@/components/ui/card";

export function SentimentPanel({ prediction }: { prediction: any }) {
  return (
    <Card>
      <h3 className="mb-3 text-lg font-semibold">Sentiment Dashboard</h3>
      <ul className="space-y-2 text-sm">
        <li>News sentiment: {prediction.sentiment_score}</li>
        <li>Expert sentiment: {prediction.expert_sentiment}</li>
        <li>Social sentiment: {Math.max(30, prediction.sentiment_score - 7)}</li>
      </ul>
    </Card>
  );
}
