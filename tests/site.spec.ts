import { test, expect } from "@playwright/test";
for (const [width, height] of [
  [1440, 900],
  [390, 844],
]) {
  test("Portfolio at " + width, async ({ page }) => {
    await page.setViewportSize({ width, height });
    await page.goto("/");
    await page.evaluate(() => document.fonts.ready);
    await page.waitForSelector("canvas");
    if (width <= 760) {
      const rail = await page.locator(".journey canvas").boundingBox();
      const timeline = await page.locator(".journey > div").boundingBox();
      expect(rail!.height).toBeCloseTo(timeline!.height, 0);
    }
    await page.screenshot({ path: "/tmp/home" + width + ".png" });
    await expect(page.locator(".hire")).not.toBeInViewport();
    await page.getByText("Reveal my fix").click();
    await expect(page.locator("mark")).toContainText("toBeVisible");
    await page.getByText("Centennial College").scrollIntoViewIfNeeded();
    await page.screenshot({ path: "/tmp/history" + width + ".png" });
    await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
    await page.locator(".hire").hover();
    await expect(page.locator(".glove")).toBeVisible();
    await expect(page.locator(".glove")).toHaveCSS("width", "26px");
    const hire = (await page.locator(".hire").boundingBox())!;
    expect(hire.x + hire.width / 2).toBeCloseTo(width / 2, 0);
    const bottom = hire.y + hire.height;
    expect(height - bottom).toBeGreaterThan(200);
    await page.mouse.move(width / 2, bottom + 130, { steps: 10 });
    await expect(page.locator(".ink path").first()).toHaveAttribute("d", /M/);
    await page.screenshot({ path: "/tmp/footer" + width + ".png" });
    await page.mouse.move(width / 2, bottom + 175);
    await expect(page.locator(".hire.impact")).toBeVisible();
    await expect(page.locator(".hire b")).toHaveCSS("transform", "none");
    await expect(page.locator(".hire .ink path").first()).not.toHaveAttribute(
      "d",
      /M/,
    );
    expect(await page.locator(".hire").boundingBox()).toEqual(hire);
    await page.getByText("Hire Srinivas").click();
    await expect(page.getByText("Email")).toHaveAttribute(
      "href",
      "mailto:contact@hiresrinivas.com",
    );
    await expect(page.getByText("LinkedIn")).toHaveAttribute(
      "href",
      "https://www.linkedin.com/in/srinivas-viswanathan/",
    );
    await expect(page.locator(".toy")).toHaveCount(24);
    await page
      .locator(".toy img")
      .evaluateAll((images) =>
        Promise.all(images.map((img) => (img as HTMLImageElement).decode())),
      );
    await page.screenshot({ path: "/tmp/contact" + width + ".png" });
    const toy = page.getByRole("button", { name: "Playwright", exact: true });
    await expect
      .poll(async () => (await toy.boundingBox())!.y)
      .toBeGreaterThan(height * 0.5);
    await page.waitForTimeout(1900);
    const pos = await toy.boundingBox();
    await page.mouse.move(pos!.x + pos!.width / 2, pos!.y + pos!.height / 2);
    await page.mouse.down();
    await expect(page.locator(".pit")).toHaveCSS("cursor", "grabbing");
    await page.mouse.move(width / 2, height * 0.63, { steps: 12 });
    await page.mouse.up();
    await expect
      .poll(async () => (await toy.boundingBox())!.y)
      .not.toBe(pos!.y);
    await page.getByText("Pause").click();
    await page.getByText("Home", { exact: true }).click();
    await expect(page).toHaveURL("/");
  });
}
test("contact designs", async ({ page }) => {
  for (const option of ["sticker", "glass", "ink"]) {
    await page.goto("/contact?style=" + option);
    const group = page.locator(".actions." + option);
    await expect(group).toBeVisible();
    await page.waitForTimeout(2700);
    await page.screenshot({ path: "/tmp/" + option + ".png" });
    await group.locator(".mail").click();
    await expect(group.locator(".launch .plane")).toHaveCSS(
      "animation-name",
      "flight",
    );
    await page.goto("about:blank");
  }
});
