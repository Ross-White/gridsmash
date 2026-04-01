import { Suspense } from "react";
import { getRegionalIntensity } from "@/lib/carbon-intensity";
import { RegionCard } from "@/components/regional/region-card";
import { Skeleton } from "@/components/ui/skeleton";

export const dynamic = "force-dynamic";

async function RegionalGrid() {
  const res = await getRegionalIntensity();
  const regions = res.data[0]?.regions ?? [];

  const sorted = [...regions].sort((a, b) => a.intensity.forecast - b.intensity.forecast);

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
      {sorted.map((region) => (
        <RegionCard key={region.regionid} region={region} />
      ))}
    </div>
  );
}

export default function RegionalPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Regional</h1>
        <p className="text-sm text-muted-foreground mt-1">
          Carbon intensity by GB distribution network region, sorted cleanest first
        </p>
      </div>

      <Suspense
        fallback={
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {Array.from({ length: 14 }).map((_, i) => (
              <Skeleton key={i} className="h-32 rounded-xl" />
            ))}
          </div>
        }
      >
        <RegionalGrid />
      </Suspense>
    </div>
  );
}
