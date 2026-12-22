import { pageMeta } from "../seo";
export const metadata = pageMeta(
  "/contact",
  "Contact Srinivas Viswanathan | Senior SDET in Canada",
  "Reach Srinivas on LinkedIn about Senior SDET and quality engineering roles in Canada or the US. Based in Fredericton, NB. Remote preferred.",
);
export default function ContactLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
