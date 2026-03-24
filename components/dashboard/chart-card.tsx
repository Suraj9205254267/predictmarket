"use client";

import { Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { Card } from "@/components/ui/card";

export function ChartCard({ data }: { data: { month: string; value: number }[] }) {
  return (
    <Card className="h-72">
      <h3 className="mb-3 text-lg font-semibold">Historical Analysis</h3>
      <ResponsiveContainer width="100%" height="85%">
        <LineChart data={data}>
          <XAxis dataKey="month" stroke="#9CA3AF" />
          <YAxis stroke="#9CA3AF" />
          <Tooltip />
          <Line type="monotone" dataKey="value" stroke="#00FFB2" strokeWidth={2} />
        </LineChart>
      </ResponsiveContainer>
    </Card>
  );
}
