import { test, expect } from "@playwright/test";
test("search and sharing metadata", async ({ page, request }) => {
  await page.goto("/");
  await expect(page).toHaveTitle(/Senior SDET/);
  await expect(page.locator("link[rel=canonical]")).toHaveAttribute(
    "href",
    "https://hiresrinivas.com",
  );
  const icon = await page.locator("link[rel=icon]").last().getAttribute("href");
  expect(await (await request.get(icon!)).text()).toContain("#fe480e");
  const profile = JSON.parse(
    (await page.locator('script[type="application/ld+json"]').textContent())!,
  );
  expect(profile.mainEntity.name).toEqual("Srinivas Viswanathan");
  await page.goto("/contact?utm_source=linkedin");
  await expect(page.locator("link[rel=canonical]")).toHaveAttribute(
    "href",
    "https://hiresrinivas.com/contact",
  );
  expect(await (await request.get("/robots.txt")).text()).toContain(
    "https://hiresrinivas.com/sitemap.xml",
  );
  expect(await (await request.get("/sitemap.xml")).text()).toContain(
    "https://hiresrinivas.com/contact",
  );
});
test("visit source and refresh deduplication", async ({ browser, baseURL }) => {
  test.skip(
    !process.env.VISIT_DIR || !!process.env.UPSTASH_REDIS_REST_URL,
    "Requires isolated local storage",
  );
  for (const [suffix, ref, expected] of [
    ["?utm_source=linkedin", "", "linkedin"],
    ["", "https://www.google.ca/", "google"],
    ["", "", "direct"],
  ]) {
    const page = await browser.newPage({ baseURL, userAgent: "Portfolio QA" });
    const visit = page.waitForResponse("**/api/visits");
    await page.goto("/" + suffix, { referer: ref || undefined });
    const res = await visit;
    expect(res.status()).toBe(200);
    expect(res.request().headers()["x-visit-source"]).toBe(expected);
    const { total } = await res.json();
    expect(total).toBeGreaterThan(0);
    const reload = page.waitForResponse("**/api/visits");
    await page.reload();
    expect(await (await reload).json()).toEqual({ total });
    await expect(page.locator(".visit-total")).toContainText("site visit");
    await page.close();
  }
});
