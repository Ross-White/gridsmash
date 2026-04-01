import type { IntensityIndex } from "./carbon-intensity/types";

export const INTENSITY_COLOURS: Record<IntensityIndex, string> = {
  "very low": "#16a34a",   // green-600
  "low": "#65a30d",        // lime-600
  "moderate": "#ca8a04",   // yellow-600
  "high": "#ea580c",       // orange-600
  "very high": "#dc2626",  // red-600
};

export const INTENSITY_BG: Record<IntensityIndex, string> = {
  "very low": "bg-green-600",
  "low": "bg-lime-600",
  "moderate": "bg-yellow-600",
  "high": "bg-orange-600",
  "very high": "bg-red-600",
};

export const INTENSITY_TEXT: Record<IntensityIndex, string> = {
  "very low": "text-green-600",
  "low": "text-lime-600",
  "moderate": "text-yellow-600",
  "high": "text-orange-600",
  "very high": "text-red-600",
};

export const FUEL_COLOURS: Record<string, string> = {
  gas: "#f97316",
  coal: "#78716c",
  biomass: "#84cc16",
  nuclear: "#a78bfa",
  hydro: "#38bdf8",
  imports: "#94a3b8",
  other: "#cbd5e1",
  wind: "#34d399",
  solar: "#fbbf24",
};
