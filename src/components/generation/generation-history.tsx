"use client";

import useSWR from "swr";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import type { GenerationMixResponse, FuelType } from "@/lib/carbon-intensity/types";
import { FUEL_COLOURS } from "@/lib/intensity-colours";
import { format } from "@/lib/format-date";

const RENEWABLE_FUELS: FuelType[] = ["wind", "solar", "hydro", "biomass", "nuclear"];
const FOSSIL_FUELS: FuelType[] = ["gas", "coal", "other"];
const ALL_FUELS: FuelType[] = [...RENEWABLE_FUELS, "imports", ...FOSSIL_FUELS];

const fetcher = (url: string) => fetch(url).then((r) => r.json());

export function GenerationHistory() {
  const { data, error, isLoading } = useSWR<GenerationMixResponse>(
    "/api/generation?history=true",
    fetcher,
    { refreshInterval: 5 * 60 * 1000 } // 5 min
  );

  if (isLoading) return <Skeleton className="h-96 rounded-xl" />;
  if (error || !data) {
    return (
      <Card>
        <CardContent className="py-10 text-center text-sm text-muted-foreground">
          Failed to load generation data. Please try again later.
        </CardContent>
      </Card>
    );
  }

  const chartData = data.data.map((period) => {
    const row: Record<string, string | number> = { time: format(period.from) };
    for (const fuel of ALL_FUELS) {
      const match = period.generationmix.find((f) => f.fuel === fuel);
      row[fuel] = match?.perc ?? 0;
    }
    return row;
  });

  // Summary: current renewable %
  const latest = data.data.at(-1);
  const renewablePerc = latest
    ? RENEWABLE_FUELS.reduce((sum, fuel) => {
        const match = latest.generationmix.find((f) => f.fuel === fuel);
        return sum + (match?.perc ?? 0);
      }, 0)
    : null;

  return (
    <div className="space-y-4">
      {renewablePerc !== null && (
        <p className="text-sm text-muted-foreground">
          Current low-carbon generation:{" "}
          <span className="font-semibold text-foreground text-green-600">
            {renewablePerc.toFixed(1)}%
          </span>
        </p>
      )}

      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-sm font-medium text-muted-foreground">
            Generation mix — 24h stacked area
          </CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={360}>
            <AreaChart data={chartData} margin={{ top: 4, right: 16, left: -10, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" className="stroke-border" />
              <XAxis
                dataKey="time"
                tick={{ fontSize: 11 }}
                interval="preserveStartEnd"
                tickLine={false}
              />
              <YAxis
                tick={{ fontSize: 11 }}
                tickLine={false}
                axisLine={false}
                unit="%"
                domain={[0, 100]}
              />
              <Tooltip
                formatter={(v, name) => [typeof v === "number" ? `${v.toFixed(1)}%` : "—", String(name)]}
              />
              <Legend
                iconType="circle"
                iconSize={8}
                formatter={(v) => <span className="capitalize text-xs">{v}</span>}
              />
              {ALL_FUELS.map((fuel) => (
                <Area
                  key={fuel}
                  type="monotone"
                  dataKey={fuel}
                  stackId="1"
                  stroke={FUEL_COLOURS[fuel] ?? "#94a3b8"}
                  fill={FUEL_COLOURS[fuel] ?? "#94a3b8"}
                  fillOpacity={0.8}
                  strokeWidth={0}
                />
              ))}
            </AreaChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>
    </div>
  );
}
