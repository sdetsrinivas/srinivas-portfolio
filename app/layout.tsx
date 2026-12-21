import "@fontsource-variable/inter/index.css";
import "@fontsource/caveat/latin-700.css";
import "./style.css";
export const metadata = {
  title: "Srinivas Viswanathan · Quality Engineering Architect",
  description:
    "Playwright, TypeScript and 10+ years of quality engineering. Based in Fredericton, Canada.",
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
