# Srinivas Viswanathan — portfolio

Open this directory in VS Code with Node 24 installed. Run `npm ci` then `npm run dev`. Visit http://localhost:3000 and /contact.

Replace example@example.com in app/contact/Actions.tsx and tests/site.spec.ts before publishing. Career details and review copy live in app/page.tsx. app/Spiral.tsx projects the spiral onto Canvas. app/contact/play.ts handles Matter.js physics. Tab to a tool and press Enter or Space to launch it.

## Verification

Run `npm run build`, `npx playwright install chromium`, then `npm test`. The tests start a production server on port 3000. The GitHub Actions workflow runs these checks on pushes and pull requests.

The hero is a generated illustration. Brand graphics come from Devicon and Simple Icons. Trademarks belong to their respective owners. Some tools use text symbols.

## Contact button previews

The default /contact route uses raised buttons. Compare /contact?style=glass and /contact?style=ink. The paper plane launches the visitor’s default mail handler. Reduced motion skips the animation. LinkedIn opens in a new tab.
