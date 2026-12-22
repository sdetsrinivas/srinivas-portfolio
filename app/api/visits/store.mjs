import { mkdirSync } from "node:fs";
import { join } from "node:path";
import { DatabaseSync } from "node:sqlite";

// One aggregate per source. No visitor identifiers, URLs or IP addresses.
export async function totals(source) {
  const url = process.env.UPSTASH_REDIS_REST_URL;
  const token = process.env.UPSTASH_REDIS_REST_TOKEN;
  if (url || token || process.env.VERCEL) {
    if (!url?.startsWith("https://") || !token)
      throw Error("Configure Upstash Redis for serverless hosting");
    const key = "portfolio:visits:v1";
    const commands = source ? [["HINCRBY", key, source, 1]] : [];
    commands.push(["HGETALL", key]);
    const response = await fetch(url + "/pipeline", {
      method: "POST",
      headers: {
        Authorization: "Bearer " + token,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(commands),
      cache: "no-store",
    });
    if (!response.ok) throw Error("Visit store unavailable");
    const results = await response.json();
    if (results.some((row) => row.error)) throw Error("Visit operation failed");
    const pairs = results.at(-1).result;
    const counts = {};
    for (let i = 0; i < pairs.length; i += 2)
      counts[pairs[i]] = Number(pairs[i + 1]);
    return counts;
  }
  const directory = process.env.VISIT_DIR || join(process.cwd(), ".analytics");
  mkdirSync(directory, { recursive: true });
  const db = new DatabaseSync(join(directory, "visits.sqlite"));
  try {
    db.exec(
      "PRAGMA busy_timeout=3000; CREATE TABLE IF NOT EXISTS visits(source TEXT PRIMARY KEY, count INTEGER NOT NULL)",
    );
    if (source)
      db.prepare(
        "INSERT INTO visits VALUES (?,1) ON CONFLICT(source) DO UPDATE SET count=count+1",
      ).run(source);
    return Object.fromEntries(
      db
        .prepare("SELECT source,count FROM visits")
        .all()
        .map((row) => [row.source, row.count]),
    );
  } finally {
    db.close();
  }
}
