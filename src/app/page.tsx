import { Suspense } from "react";
import { getCurrentIntensity, getCurrentGenerationMix, getIntensityLast24h } from "@/lib/carbon-intensity";
import { IntensityCard } from "@/components/dashboard/intensity-card";
import { GenerationDonut } from "@/components/dashboard/generation-donut";
import { IntensityTrend } from "@/components/dashboard/intensity-trend";
import { Skeleton } from "@/components/ui/skeleton";

// Force dynamic rendering — this page fetches live data on every request.
// Next.js will cache the upstream fetch() calls via the Data Cache (revalidate
// on the individual fetch calls in client.ts), but the page itself is not
// statically pre-rendered at build time.
export const dynamic = "force-dynamic";

async function IntensitySection() {
  const [intensityRes, mixRes] = await Promise.all([
    getCurrentIntensity(),
    getCurrentGenerationMix(),
    // getIntensityLast24h(),
  ]);

  console.log("Current intensity:", intensityRes.data[0]);
  console.log("Current generation mix:", mixRes.data);

  const current = intensityRes.data[0];
  const mix = mixRes.data;

  return (
    <>
      <IntensityCard period={current} />
      <GenerationDonut mix={mix} />
      {/* <IntensityTrend history={historyRes.data} /> */}
    </>
  );
}

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Dashboard</h1>
        <p className="text-sm text-muted-foreground mt-1">
          Live GB electricity grid status
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Suspense
          fallback={
            <>
              <Skeleton className="h-40 rounded-xl" />
              <Skeleton className="h-40 rounded-xl" />
              <Skeleton className="h-40 rounded-xl" />
            </>
          }
        >
          <IntensitySection />
        </Suspense>
      </div>
    </div>
  );
}
