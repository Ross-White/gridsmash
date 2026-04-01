"use client";

import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, Legend } from "recharts";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { GenerationMixPeriod } from "@/lib/carbon-intensity/types";
import { FUEL_COLOURS } from "@/lib/intensity-colours";
import { format } from "@/lib/format-date";

interface Props {
  mix: GenerationMixPeriod;
}

export function GenerationDonut({ mix }: Props) {
  const data = [...mix.generationmix]
    .filter((f) => f.perc > 0)
    .sort((a, b) => b.perc - a.perc);

  return (
    <Card className="md:col-span-2">
      <CardHeader className="pb-2">
        <CardTitle className="text-sm font-medium text-muted-foreground">
          Generation Mix · {format(mix.from)}
        </CardTitle>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={180}>
          <PieChart>
            <Pie
              data={data}
              dataKey="perc"
              nameKey="fuel"
              cx="50%"
              cy="50%"
              innerRadius={45}
              outerRadius={75}
              paddingAngle={2}
            >
              {data.map((entry) => (
                <Cell
                  key={entry.fuel}
                  fill={FUEL_COLOURS[entry.fuel] ?? "#94a3b8"}
                />
              ))}
            </Pie>
            <Tooltip
              formatter={(value) => [typeof value === "number" ? `${value.toFixed(1)}%` : "—"]}
              labelFormatter={(label) => String(label)}
            />
            <Legend
              iconType="circle"
              iconSize={8}
              formatter={(value) => (
                <span className="capitalize text-xs">{value}</span>
              )}
            />
          </PieChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}
