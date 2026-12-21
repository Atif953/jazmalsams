import { NextResponse } from "next/server";
import { getIntegrationStatus } from "@/lib/server/env";

export const dynamic = "force-dynamic";

/**
 * Exposes safe boolean integration readiness flags ONLY.
 * Never returns secrets, API keys, endpoints, or tokens.
 */
export async function GET() {
  return NextResponse.json(getIntegrationStatus(), {
    headers: { "Cache-Control": "no-store" },
  });
}
