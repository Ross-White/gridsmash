import { GenerationHistory } from "@/components/generation/generation-history";

export const metadata = {
  title: "Generation Mix — GridSmash",
};

export default function GenerationPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Generation Mix</h1>
        <p className="text-sm text-muted-foreground mt-1">
          Fuel-type breakdown over the past 24 hours · auto-refreshes every 5 min
        </p>
      </div>
      <GenerationHistory />
    </div>
  );
}
