"use client";

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  ReferenceLine,
} from "recharts";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { IntensityPeriod } from "@/lib/carbon-intensity/types";
import { format } from "@/lib/format-date";

interface Props {
  history: IntensityPeriod[];
}

export function IntensityTrend({ history }: Props) {
  const data = history.map((p) => ({
    time: format(p.from),
    actual: p.intensity.actual,
    forecast: p.intensity.forecast,
  }));

  // Mean of actual values for the reference line
  const actuals = data.filter((d) => d.actual !== null).map((d) => d.actual as number);
  const mean = actuals.length ? Math.round(actuals.reduce((a, b) => a + b, 0) / actuals.length) : undefined;

  return (
    <Card className="md:col-span-3">
      <CardHeader className="pb-2">
        <CardTitle className="text-sm font-medium text-muted-foreground">
          Intensity — past 24 hours
        </CardTitle>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={220}>
          <LineChart data={data} margin={{ top: 4, right: 16, left: -10, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" className="stroke-border" />
            <XAxis
              dataKey="time"
              tick={{ fontSize: 11 }}
              interval="preserveStartEnd"
              tickLine={false}
            />
            <YAxis tick={{ fontSize: 11 }} tickLine={false} axisLine={false} unit=" g" />
            <Tooltip
              formatter={(v, name) => [
                typeof v === "number" ? `${v} gCO₂/kWh` : "—",
                name === "actual" ? "Actual" : "Forecast",
              ]}
            />
            {mean !== undefined && (
              <ReferenceLine
                y={mean}
                stroke="#94a3b8"
                strokeDasharray="4 4"
                label={{ value: `avg ${mean}g`, fontSize: 10, fill: "#94a3b8" }}
              />
            )}
            <Line
              type="monotone"
              dataKey="actual"
              stroke="#16a34a"
              strokeWidth={2}
              dot={false}
              connectNulls
            />
            <Line
              type="monotone"
              dataKey="forecast"
              stroke="#94a3b8"
              strokeWidth={1.5}
              strokeDasharray="4 2"
              dot={false}
            />
          </LineChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}
