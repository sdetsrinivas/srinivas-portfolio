# Srinivas Viswanathan — portfolio

Open this directory in VS Code with Node 24 installed. Run `npm ci` then `npm run dev`. Visit http://localhost:3000 and /contact.

Replace example@example.com in app/contact/Actions.tsx and tests/site.spec.ts before publishing. Career details and review copy live in app/page.tsx. app/Spiral.tsx projects the spiral onto Canvas. app/contact/play.ts handles Matter.js physics. Tab to a tool and press Enter or Space to launch it.

## Verification

Run `npm run build`, `npx playwright install chromium`, then `npm test`. The tests start a production server on port 3000. The GitHub Actions workflow runs these checks on pushes and pull requests.

The hero is a generated illustration. Brand graphics come from Devicon and Simple Icons. Trademarks belong to their respective owners. Some tools use text symbols.

## Contact button previews

The default /contact route uses raised buttons. Compare /contact?style=glass and /contact?style=ink. The paper plane launches the visitor’s default mail handler. Reduced motion skips the animation. LinkedIn opens in a new tab.

## Publishing and search

Use Node 24. The canonical domain is https://hiresrinivas.com. Connect it to the production deployment with HTTPS and redirect www to the canonical host. Verify the domain in Google Search Console and Bing Webmaster Tools and submit /sitemap.xml. Check that both pages respond successfully and review indexing and queries in Search Console. Search and AI results are not guaranteed.

## Visit reports

A first-party cookie marks visits for 30 minutes from the last recorded page load. No individual ID is assigned. The site shows the total at the bottom of Home. Counts are approximate. Common bots, DNT and GPC are excluded. The app stores only aggregate source counts. Review privacy and cookie requirements before launch.

Run `npm run visits` on the server to see source totals. For a single Node server, mount a persistent writable volume at VISIT_DIR (default .analytics under the working directory). On Vercel or multiple instances, configure UPSTASH_REDIS_REST_URL and UPSTASH_REDIS_REST_TOKEN for a dedicated Upstash Redis database. Keep these private. To view that report locally, set those same variables in .env.local and run npm run visits. If storage is unavailable the counter hides. Use separate preview and production databases.

Share https://hiresrinivas.com/?utm_source=linkedin&utm_medium=social on LinkedIn. Other supported source tags include resume, email, github, google and bing. Without a tag, the referring hostname determines the source when available. Direct includes missing referrers. Google referrals alone cannot identify the search query.

## Cloudflare Workers and D1

Run `npm run build:cloudflare` with the existing Node 24 and Next.js dependencies. It exports the pages to `.cloudflare-build/out` using the original hero image. The build omits the Node API and preview ZIP. The Worker serves the same POST /api/visits contract using the DB binding.

Run `node cloudflare/worker.test.mjs` for offline checks with SQLite. Cloudflare's [Wrangler 4](https://www.npmjs.com/package/wrangler) is required for the Workers runtime and D1 tooling. With Wrangler available, local checks from the repository root are:

```sh
wrangler d1 migrations apply srinivas-portfolio-visits --local --config cloudflare/wrangler.jsonc
wrangler dev --local --config cloudflare/wrangler.jsonc
```

The DB binding in cloudflare/wrangler.jsonc targets srinivas-portfolio-visits. Apply the migration in cloudflare/migrations before serving live traffic. Each new database starts empty. Existing SQLite and Redis data remain separate. For the private D1 source report, use the D1 console query `SELECT source, count FROM visits ORDER BY count DESC`. The public API returns only the total.
