// Run with Playwright available in NODE_PATH; no production dependency is required.
const { chromium } = require("playwright");
const assert = require("node:assert/strict");
const path = require("node:path");
const fs = require("node:fs");

(async () => {
  const browser = await chromium.launch({
    headless: true,
    ...(process.env.CHROME_PATH
      ? { executablePath: process.env.CHROME_PATH }
      : {}),
  });
  const output = process.env.SCREENSHOT_DIR;
  if (output) fs.mkdirSync(output, { recursive: true });

  try {
    // [width, height]: includes the iPhone Duo inner display (landscape ~871x547, portrait 669x951)
    for (const [width, height] of [
      [2560, 1440],
      [1920, 1080],
      [1440, 960],
      [1280, 720],
      [1024, 960],
      [1023, 768],
      [951, 585],
      [871, 547],
      [768, 960],
      [669, 951],
      [430, 932],
      [390, 844],
      [382, 580],
      [375, 667],
      [320, 568],
    ]) {
      const page = await browser.newPage({
        viewport: { width, height },
        hasTouch: true,
        locale: "it-IT",
        colorScheme: "light",
        reducedMotion: "reduce",
      });
      page.setDefaultTimeout(4500);
      const errors = [];
      page.on("pageerror", (error) => errors.push(error.message));
      await page.goto(process.env.SITE_URL || "http://127.0.0.1:3000/", {
        waitUntil: "load",
      });
      await page.evaluate(() => document.fonts.ready);
      assert.equal(await page.locator("#education strong").count(), 2);
      assert.equal(
        await page.locator("#education h2").innerText(),
        "Formazione",
      );
      assert.equal(await page.locator("#skills h3").count(), 4);
      await page.locator("#skills summary").first().click();
      assert(await page.locator("#skills details p").first().isVisible());
      assert.equal(await page.locator("article").count(), 3);
      assert.equal(await page.locator("h3").first().innerText(), "Miralia");
      assert.equal(
        await page
          .locator("#gallery")
          .evaluate(
            (el) => getComputedStyle(el).gridTemplateColumns.split(" ").length,
          ),
        width <= 620 ? 1 : width < 960 ? 2 : 3,
      );
      await page.locator(".toolbar button").click();
      assert.equal(await page.locator("article").count(), 8);
      assert.equal(
        await page.locator('article a[target="_blank"][rel~="noopener"]').count(),
        8,
      );
      await page.evaluate(() =>
        Promise.all(
          Array.from(document.images, (img) => {
            img.loading = "eager";
            return img.decode();
          }),
        ),
      );
      assert(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth,
        ),
      );
      await page.locator("summary").first().click();
      assert(await page.locator("details p").first().isVisible());
      await page.locator(".toolbar button").click();
      await page.getByText("EN", { exact: true }).click();
      await page.selectOption("select", "dark");
      await page.reload();
      await page.waitForSelector("html[lang=en][data-theme=dark] h1");
      assert.equal(
        await page.locator("#heading").innerText(),
        "Selected projects",
      );
      assert.equal(
        await page.locator("#education h2").innerText(),
        "Education",
      );
      assert(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth,
        ),
      );
      await page.selectOption("select", "light");
      await page.waitForSelector("html[data-theme=light] h1");
      await page.selectOption("select", "system");
      await page.emulateMedia({ colorScheme: "dark" });
      await page.waitForSelector("html[data-theme=dark] h1");
      if (output)
        await page.screenshot({
          path: path.join(output, width + ".png"),
          fullPage: true,
        });
      assert.deepEqual(errors, []);
      await page.close();
      console.log(width, "OK");
    }
    const desktop = await browser.newPage({
      reducedMotion: "no-preference",
      locale: "en",
      colorScheme: "light",
    });
    const motionErrors = [];
    desktop.on("pageerror", (error) => motionErrors.push(error.message));
    await desktop.goto(process.env.SITE_URL || "http://127.0.0.1:3000/");
    const preview = desktop.locator(".preview").first();
    await preview.hover({ position: { x: 60, y: 40 } });
    assert.equal(
      await preview.evaluate((el) => el.style.getPropertyValue("--x")),
      "60px",
    );
    await desktop.waitForFunction(
      () =>
        getComputedStyle(document.querySelector(".preview"), "::after")
          .opacity === "1",
    );
    await desktop.waitForSelector("article.revealed");
    const summary = desktop.locator("article summary").first();
    await summary.press("Enter");
    await desktop.waitForSelector("article details[open]");
    await summary.press("Enter");
    await desktop.waitForSelector("article details:not([open])");
    await desktop.locator("select").evaluate((select) => {
      for (const value of ["dark", "light", "dark"]) {
        select.value = value;
        select.dispatchEvent(new Event("change", { bubbles: true }));
      }
    });
    await desktop.waitForSelector(
      "html[data-theme=dark]:not([data-transition])",
    );
    await desktop.getByText("IT", { exact: true }).click();
    await desktop.waitForSelector("html[lang=it]:not([data-transition])");
    assert.deepEqual(motionErrors, []);
    await desktop.emulateMedia({ reducedMotion: "reduce" });
    assert.equal(
      await preview.evaluate((el) => getComputedStyle(el, "::after").content),
      "none",
    );
    assert.equal(
      await preview
        .locator("img")
        .evaluate((el) => getComputedStyle(el).transform),
      "none",
    );
    await desktop.close();
  } finally {
    await browser.close();
  }
})();
