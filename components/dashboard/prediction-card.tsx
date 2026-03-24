import { Card } from "@/components/ui/card";

type Props = {
  prediction: any;
};

export function PredictionCard({ prediction }: Props) {
  return (
    <Card className="space-y-3">
      <h3 className="text-lg font-semibold">Prediction</h3>
      <p className="text-2xl font-bold text-bullish">{prediction.expected_return}</p>
      <p>Confidence: {prediction.confidence}</p>
      <p>Sentiment score: {prediction.sentiment_score}</p>
      <p className="text-sm text-white/80">{prediction.reasoning}</p>
    </Card>
  );
}
