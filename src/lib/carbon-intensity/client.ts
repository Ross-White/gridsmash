import type {
  NationalIntensityResponse,
  GenerationMixResponse,
  IntensityHistoryResponse,
  RegionalIntensityResponse,
} from "./types";

const BASE_URL = "https://api.carbonintensity.org.uk";

async function apiFetch<T>(path: string, revalidate?: number): Promise<T> {
  const res = await fetch(`${BASE_URL}${path}`, {
    headers: { Accept: "application/json" },
    next: revalidate !== undefined ? { revalidate } : { revalidate: 300 },
  });

  if (!res.ok) {
    throw new Error(`Carbon Intensity API error: ${res.status} ${res.statusText}`);
  }

  return res.json() as Promise<T>;
}

/** Current national carbon intensity (updates every 30 min) */
export function getCurrentIntensity() {
  return apiFetch<NationalIntensityResponse>("/intensity", 300);
}

/** Current national generation mix */
export function getCurrentGenerationMix() {
  return apiFetch<GenerationMixResponse>("/generation", 300);
}

/** Past 24 hours of national intensity data (48 half-hour periods) */
// export function getIntensityLast24h() {
//   return apiFetch<IntensityHistoryResponse>("/intensity/pt24h", 1800);
// }

/** Past 24 hours of generation mix history (48 half-hour periods) */
export function getGenerationMixLast24h() {
  return apiFetch<GenerationMixResponse>("/generation/pt24h", 1800);
}

/** Current intensity + generation mix for all UK regions */
export function getRegionalIntensity() {
  return apiFetch<RegionalIntensityResponse>("/regional", 300);
}
