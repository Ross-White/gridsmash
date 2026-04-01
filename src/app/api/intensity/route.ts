import { NextResponse } from "next/server";
import { getCurrentIntensity, getIntensityLast24h } from "@/lib/carbon-intensity";

export const revalidate = 300;

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const history = searchParams.get("history") === "true";

  const data = history ? await getIntensityLast24h() : await getCurrentIntensity();
  return NextResponse.json(data);
}
