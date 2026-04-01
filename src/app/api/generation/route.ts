import { NextResponse } from "next/server";
import { getCurrentGenerationMix, getGenerationMixLast24h } from "@/lib/carbon-intensity";

export const revalidate = 300;

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const history = searchParams.get("history") === "true";

  const data = history ? await getGenerationMixLast24h() : await getCurrentGenerationMix();
  return NextResponse.json(data);
}
