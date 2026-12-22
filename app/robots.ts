export const dynamic = "force-static";
import { site } from "./seo";
export default function robots() {
  return {
    rules: { userAgent: "*", allow: "/", disallow: "/api/" },
    sitemap: site + "/sitemap.xml",
  };
}
