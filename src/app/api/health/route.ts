import { NextResponse } from "next/server";

export function GET() {
  return NextResponse.json({
    status: "ok",
    service: "aceler-core-bootstrap",
    version: "0.1.0",
    modules: ["identity", "personal-memory", "local-data", "sync-engine", "permissions", "ai-gateway"]
  });
}
