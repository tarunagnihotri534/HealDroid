import { NextRequest, NextResponse } from "next/server";

function isOriginAllowed(origin: string): boolean {
  const envOrigins = process.env.ALLOWED_ORIGINS;
  if (envOrigins && envOrigins.trim()) {
    const allowed = envOrigins
      .split(",")
      .map((o) => o.trim())
      .filter(Boolean);
    return allowed.includes("*") || allowed.includes(origin);
  }

  // Default: allow Vercel deployments and local development origins
  return (
    /^https:\/\/[a-z0-9-]+\.vercel\.app$/i.test(origin) ||
    /^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/i.test(origin)
  );
}

function applyCorsHeaders(headers: Headers, origin: string | null) {
  if (origin && isOriginAllowed(origin)) {
    headers.set("Access-Control-Allow-Origin", origin);
    headers.set("Vary", "Origin");
  }
  headers.set("Access-Control-Allow-Methods", "GET, POST, OPTIONS");
  headers.set("Access-Control-Allow-Headers", "Content-Type, Authorization");
  headers.set("Access-Control-Max-Age", "86400");
}

export function middleware(req: NextRequest) {
  const origin = req.headers.get("origin");

  if (req.method === "OPTIONS") {
    const preflight = new NextResponse(null, { status: 204 });
    applyCorsHeaders(preflight.headers, origin);
    return preflight;
  }

  const res = NextResponse.next();
  applyCorsHeaders(res.headers, origin);
  return res;
}

export const config = {
  matcher: "/api/:path*",
};
