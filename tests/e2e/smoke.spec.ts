import { expect, test } from "@playwright/test";

const VIEWPORTS = [
  { name: "desktop", width: 1440, height: 900 },
  { name: "mobile", width: 375, height: 812 },
];

for (const vp of VIEWPORTS) {
  test.describe(`Ancient Fog E2E (${vp.name})`, () => {
    test.use({ viewport: { width: vp.width, height: vp.height } });

    test("renders cleanly with 0 console/network errors and no horizontal overflow", async ({
      page,
    }) => {
      const consoleErrors: string[] = [];
      const failedResponses: string[] = [];

      page.on("console", (msg) => {
        if (msg.type() === "error") consoleErrors.push(msg.text());
      });
      page.on("response", (res) => {
        if (res.status() >= 400) failedResponses.push(`${res.status()} ${res.url()}`);
      });

      await page.goto("/");
      await expect(page.locator("#plateGrid .plate-card")).toHaveCount(30);

      // Verify zero horizontal overflow
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth > window.innerWidth
      );
      expect(overflow).toBe(false);

      // Verify all eager/visible images decoded
      await page.evaluate(async () => {
        const imgs = Array.from(document.querySelectorAll("img"));
        for (const img of imgs) {
          if (img.loading === "lazy") img.scrollIntoView();
        }
      });
      await page.waitForTimeout(400);

      const brokenImgs = await page.evaluate(() =>
        Array.from(document.querySelectorAll("img"))
          .filter((img) => {
            const src = img.getAttribute("src") || "";
            return src.length > 0 && img.complete && img.naturalWidth === 0;
          })
          .map((img) => img.getAttribute("src"))
      );
      expect(brokenImgs).toEqual([]);
      expect(consoleErrors).toEqual([]);
      expect(failedResponses).toEqual([]);
    });

    test("filters, searches, opens modal with keyboard, and exports PNG card", async ({ page }) => {
      await page.goto("/?era=cretaceous");
      await expect(page.locator("#plateGrid .plate-card")).toHaveCount(19);

      // Press "/" shortcut from heading and verify "/" does not leak into search input
      await page.locator("h1").click();
      await page.keyboard.press("/");
      await expect(page.locator("#archiveSearchInput")).toBeFocused();
      await expect(page.locator("#archiveSearchInput")).toHaveValue("");

      // Search for Rajasaurus
      await page.fill("#archiveSearchInput", "rajasaurus");
      await expect(page.locator("#plateGrid .plate-card")).toHaveCount(1);

      // Open modal via title trigger
      await page.click(".plate-title-trigger");
      await expect(page.locator("#plateModal")).toBeVisible();
      await expect(page.locator("#modalTitle")).toHaveText("Rajasaurus narmadensis");

      // Download Field Card PNG
      const downloadPromise = page.waitForEvent("download");
      await page.click("#modalDownloadBtn");
      const download = await downloadPromise;
      expect(download.suggestedFilename()).toContain(".png");

      // Escape closes modal
      await page.keyboard.press("Escape");
      await expect(page.locator("#plateModal")).toBeHidden();
    });
  });
}
