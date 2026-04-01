/**
 * Types for the UK Carbon Intensity API
 * https://api.carbonintensity.org.uk/
 */

export type IntensityIndex = "very low" | "low" | "moderate" | "high" | "very high";

export interface IntensityValue {
  forecast: number;
  actual: number | null;
  index: IntensityIndex;
}

export interface IntensityPeriod {
  from: string; // ISO 8601
  to: string;
  intensity: IntensityValue;
}

export interface NationalIntensityResponse {
  data: IntensityPeriod[];
}

// Generation mix

export type FuelType =
  | "gas"
  | "coal"
  | "biomass"
  | "nuclear"
  | "hydro"
  | "imports"
  | "other"
  | "wind"
  | "solar";

export interface GenerationFuel {
  fuel: FuelType;
  perc: number;
}

export interface GenerationMixPeriod {
  from: string;
  to: string;
  generationmix: GenerationFuel[];
}

export interface GenerationMixResponse {
  data: GenerationMixPeriod[];
}

// 24h history (array of periods)
export interface IntensityHistoryResponse {
  data: IntensityPeriod[];
}

// Regional

export interface RegionShortname {
  shortname: string;
}

export interface RegionIntensity {
  forecast: number;
  index: IntensityIndex;
}

export interface RegionGenerationFuel {
  fuel: FuelType;
  perc: number;
}

export interface RegionData {
  regionid: number;
  dnoregion: string;
  shortname: string;
  intensity: RegionIntensity;
  generationmix: RegionGenerationFuel[];
}

export interface RegionalPeriod {
  from: string;
  to: string;
  regions: RegionData[];
}

export interface RegionalIntensityResponse {
  data: RegionalPeriod[];
}
