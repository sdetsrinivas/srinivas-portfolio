import { handleVisit } from "../app/api/visits/handler.mjs";

async function readTotal(db, source) {
  const total = db.prepare(
    "SELECT COALESCE(SUM(count), 0) AS total FROM visits",
  );
  if (!source) return total.first("total");

  const increment = db
    .prepare(
      "INSERT INTO visits (source, count) VALUES (?, 1) ON CONFLICT(source) DO UPDATE SET count = count + 1",
    )
    .bind(source);
  // D1 executes the batch in one transaction, including the total read.
  const [, summary] = await db.batch([increment, total]);
  return summary.results[0].total;
}

export default {
  fetch(request, env) {
    const path = new URL(request.url).pathname;
    if (path === "/api/visits") {
      if (request.method !== "POST") {
        return new Response(null, { status: 405, headers: { Allow: "POST" } });
      }
      return handleVisit(request, (source) => readTotal(env.DB, source));
    }
    if (path.startsWith("/api/")) return new Response(null, { status: 404 });
    return env.ASSETS.fetch(request);
  },
};
