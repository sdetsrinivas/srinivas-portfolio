import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { DatabaseSync } from "node:sqlite";
import test from "node:test";
import worker from "./worker.mjs";

const schema = readFileSync(
  new URL("./migrations/0001_visits.sql", import.meta.url),
  "utf8",
);

// Exercise the actual migration and queries against SQLite with the D1 calls used here.
function binding(sqlite) {
  return {
    prepare(sql) {
      const statement = sqlite.prepare(sql);
      return {
        bind(source) {
          return { run: () => statement.run(source) };
        },
        first(column) {
          return statement.get()[column];
        },
        run() {
          return { results: statement.all() };
        },
      };
    },
    batch(statements) {
      sqlite.exec("BEGIN");
      try {
        const results = statements.map((statement) => statement.run());
        sqlite.exec("COMMIT");
        return results;
      } catch (error) {
        sqlite.exec("ROLLBACK");
        throw error;
      }
    },
  };
}

function visit(env, headers = {}) {
  return worker.fetch(
    new Request("https://hiresrinivas.com/api/visits", {
      method: "POST",
      headers: { "x-visit-source": "linkedin", ...headers },
    }),
    env,
  );
}

test("preserve prior counts and apply the session and privacy rules", async (t) => {
  const sqlite = new DatabaseSync(":memory:");
  t.after(() => sqlite.close());
  sqlite.exec(schema);
  sqlite.exec("INSERT INTO visits VALUES ('google', 5)");
  sqlite.exec(schema);
  const env = { DB: binding(sqlite) };
  const response = await visit(env);
  assert.deepEqual(await response.json(), { total: 6 });
  assert.match(response.headers.get("set-cookie"), /Max-Age=1800; Secure/);
  for (const headers of [
    { cookie: "other=1; sv_visit=1" },
    { dnt: "1" },
    { "sec-gpc": "1" },
    { "user-agent": "ExampleBot" },
  ]) {
    assert.deepEqual(await (await visit(env, headers)).json(), { total: 6 });
  }
  assert.equal(
    (await visit(env, { "sec-fetch-site": "cross-site" })).status,
    400,
  );
  assert.equal((await visit(env, { "x-visit-source": "unknown" })).status, 400);
  assert.deepEqual(await (await visit(env)).json(), { total: 7 });
  assert.equal(
    sqlite.prepare("SELECT count FROM visits WHERE source='linkedin'").get()
      .count,
    2,
  );
});

test("storage failures leave the visitor eligible for a retry", async () => {
  const response = await visit({});
  assert.equal(response.status, 503);
  assert.equal(response.headers.has("set-cookie"), false);
});

test("only POST can count a visit and contact routes to assets", async () => {
  const env = {
    ASSETS: { fetch: (request) => new Response(new URL(request.url).pathname) },
  };
  const get = (path) =>
    worker.fetch(new Request("https://hiresrinivas.com" + path), env);
  assert.equal(get("/api/visits").status, 405);
  assert.equal(get("/api/sources").status, 404);
  assert.equal(await get("/contact").text(), "/contact");
});
