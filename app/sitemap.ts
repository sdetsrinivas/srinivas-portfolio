export const dynamic = "force-static";
import { site } from "./seo";
export default function sitemap() {
  return [{ url: site + "/" }, { url: site + "/contact" }];
}
