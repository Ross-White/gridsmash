import { NextResponse } from "next/server";
import { getRegionalIntensity } from "@/lib/carbon-intensity";

export const revalidate = 300;

export async function GET() {
  const data = await getRegionalIntensity();
  return NextResponse.json(data);
}
