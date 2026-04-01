import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import type { IntensityPeriod } from "@/lib/carbon-intensity/types";
import { INTENSITY_COLOURS } from "@/lib/intensity-colours";
import { format } from "@/lib/format-date";

interface Props {
  period: IntensityPeriod;
}

export function IntensityCard({ period }: Props) {
  const { intensity } = period;
  const value = intensity.actual ?? intensity.forecast;
  const colour = INTENSITY_COLOURS[intensity.index];

  return (
    <Card>
      <CardHeader className="pb-2">
        <CardTitle className="text-sm font-medium text-muted-foreground">
          Carbon Intensity
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        <div className="flex items-end gap-2">
          <span className="text-4xl font-bold tabular-nums" style={{ color: colour }}>
            {value}
          </span>
          <span className="text-sm text-muted-foreground mb-1">gCO₂/kWh</span>
        </div>
        <Badge
          className="capitalize text-white"
          style={{ backgroundColor: colour }}
        >
          {intensity.index}
        </Badge>
        <p className="text-xs text-muted-foreground">
          {format(period.from)} – {format(period.to)}
        </p>
      </CardContent>
    </Card>
  );
}
