import { NextRequest, NextResponse } from "next/server";
import { totals } from "./store.mjs";
export const runtime = "nodejs";
export async function POST(req: NextRequest) {
  const source = req.headers.get("x-visit-source");
  const site = req.headers.get("sec-fetch-site");
  if (
    (site && site !== "same-origin") ||
    !source ||
    ![
      "linkedin",
      "google",
      "github",
      "bing",
      "email",
      "resume",
      "other",
      "direct",
    ].includes(source)
  )
    return new Response(null, { status: 400 });
  const skip =
    /bot|crawler|spider|headless/i.test(req.headers.get("user-agent") || "") ||
    req.headers.get("dnt") === "1" ||
    req.headers.get("sec-gpc") === "1";
  try {
    const counts: Record<string, number> = await totals(
      skip || req.cookies.has("sv_visit") ? null : source,
    );
    const res = NextResponse.json(
      { total: Object.values(counts).reduce((a, b) => a + b, 0) },
      { headers: { "Cache-Control": "no-store" } },
    );
    if (!skip)
      res.cookies.set("sv_visit", "1", {
        httpOnly: true,
        sameSite: "lax",
        secure: req.nextUrl.protocol === "https:",
        path: "/",
        maxAge: 1800,
      });
    return res;
  } catch {
    return new Response(null, { status: 503 });
  }
}
