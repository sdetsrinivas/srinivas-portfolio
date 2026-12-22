export async function handleVisit(req, readTotal) {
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
  const returning = /(?:^|;\s*)sv_visit=/.test(req.headers.get("cookie") || "");
  try {
    const total = await readTotal(skip || returning ? null : source);
    const headers = new Headers({ "Cache-Control": "no-store" });
    if (!skip) {
      const secure = new URL(req.url).protocol === "https:" ? "; Secure" : "";
      headers.set(
        "Set-Cookie",
        "sv_visit=1; Path=/; HttpOnly; SameSite=Lax; Max-Age=1800" + secure,
      );
    }
    return Response.json({ total }, { headers });
  } catch {
    return new Response(null, { status: 503 });
  }
}
