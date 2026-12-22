import "@fontsource-variable/inter/index.css";
import "@fontsource/caveat/latin-700.css";
import "./style.css";
import { pageMeta } from "./seo";
import { Visits } from "./Visits";
export const metadata = pageMeta(
  "/",
  "Srinivas Viswanathan | Senior SDET & Quality Engineering Architect",
  "Based in Canada and open to remote roles across Canada and the US. 10+ years in code review, Playwright, TypeScript, UI and API test automation.",
);
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <Visits>{children}</Visits>
      </body>
    </html>
  );
}
