import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import type { RegionData } from "@/lib/carbon-intensity/types";
import { INTENSITY_COLOURS, FUEL_COLOURS } from "@/lib/intensity-colours";

interface Props {
  region: RegionData;
}

export function RegionCard({ region }: Props) {
  const { intensity, generationmix, shortname } = region;
  const colour = INTENSITY_COLOURS[intensity.index];

  // Top 3 fuels by percentage
  const topFuels = [...generationmix]
    .sort((a, b) => b.perc - a.perc)
    .slice(0, 4)
    .filter((f) => f.perc > 0);

  return (
    <Card>
      <CardHeader className="pb-2 flex-row items-center justify-between space-y-0">
        <CardTitle className="text-sm font-medium">{shortname}</CardTitle>
        <Badge className="text-white capitalize" style={{ backgroundColor: colour }}>
          {intensity.index}
        </Badge>
      </CardHeader>
      <CardContent className="space-y-3">
        <div className="flex items-end gap-1">
          <span className="text-3xl font-bold tabular-nums" style={{ color: colour }}>
            {intensity.forecast}
          </span>
          <span className="text-xs text-muted-foreground mb-1">gCO₂/kWh</span>
        </div>

        {/* Mini fuel bar */}
        <div className="flex h-2 rounded-full overflow-hidden gap-px">
          {topFuels.map((f) => (
            <div
              key={f.fuel}
              style={{
                width: `${f.perc}%`,
                backgroundColor: FUEL_COLOURS[f.fuel] ?? "#94a3b8",
              }}
              title={`${f.fuel}: ${f.perc.toFixed(1)}%`}
            />
          ))}
        </div>

        <div className="flex flex-wrap gap-1">
          {topFuels.map((f) => (
            <span key={f.fuel} className="text-xs text-muted-foreground capitalize">
              {f.fuel} {f.perc.toFixed(0)}%
            </span>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
