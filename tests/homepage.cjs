// Run with Playwright available in NODE_PATH; no production dependency is required.
const { chromium } = require("playwright");
const assert = require("node:assert/strict");
const path = require("node:path");
const fs = require("node:fs");

(async () => {
  const browser = await chromium.launch({
    headless: true,
    ...(process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : {}),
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
      [871, 547],
      [768, 960],
      [669, 951],
      [430, 932],
      [390, 844],
      [375, 667],
      [320, 568],
    ]) {
      const mobile = width <= 720;
      const page = await browser.newPage({
        viewport: { width, height },
        hasTouch: true,
        permissions: ["clipboard-write"],
        locale: "it-IT",
        colorScheme: "light",
        reducedMotion: "reduce",
      });
      page.setDefaultTimeout(4500);
      const errors = [];
      page.on("pageerror", (error) => errors.push(error.message));
      await page.goto(process.env.SITE_URL || "http://127.0.0.1:3000/", { waitUntil: "load" });
      await page.evaluate(() => document.fonts.ready);

      assert.equal(await page.locator("html").getAttribute("lang"), "it");
      assert.equal(await page.locator('a[href$=".pdf"]').count(), 0, "No CV download link");
      assert.equal(
        await page
          .locator("header")
          .textContent()
          .then((t) => t.includes("Torino")),
        false,
        "No personal location in header",
      );
      assert.equal(
        await page
          .locator(".hero")
          .textContent()
          .then((t) => t.includes("Torino")),
        false,
        "No personal location in hero",
      );
      assert.equal(await page.locator("#experience").count(), 0, "No CV-style work history section");
      assert.equal(await page.locator("#skills details").count(), 4);
      assert.equal(await page.locator(".education strong").count(), 2);
      assert.doesNotMatch(await page.locator("#about").innerText(), /Lingue|Madrelingua/i);
      assert.match(await page.locator("#about").innerText(), /Polytechnic University of Turin/);
      assert.match(await page.locator("#about").innerText(), /Ferrara/);
      if (await page.locator(".menu").isVisible()) await page.locator(".menu").tap();
      await page.locator('nav a[href="#about"]').tap();
      assert.equal(new URL(page.url()).hash, "#about");
      const desktop = width >= 1024;
      if (desktop) {
        const cards = page.locator(".project-card");
        const dialog = page.locator(".project-dialog");
        assert.equal(await cards.count(), 8);
        assert.equal(await page.locator(".stage").count(), 0);
        const lead = await page.locator(".feature").boundingBox();
        const side = await page.locator(".side").first().boundingBox();
        assert.ok(lead.width > side.width && lead.x + lead.width < side.x);
        assert.ok(lead.y + lead.height <= height);
        assert.equal(await page.locator(".skill-column").count(), 4);
        const columns = await page
          .locator(".skill-column")
          .evaluateAll((nodes) => nodes.map((n) => n.offsetTop));
        assert.equal(new Set(columns).size, 1);
        for (let i = 0; i < 8; i++) {
          const card = cards.nth(i);
          await card.click();
          await dialog.waitFor();
          assert.ok((await dialog.locator("h2").textContent()).length > 3);
          assert.equal(await dialog.locator("a.bar").getAttribute("target"), "_blank");
          assert.equal(await dialog.locator("a.bar").getAttribute("href") !== null, true);
          await dialog.locator("img").evaluate((img) => img.decode());
          if (i === 0) await dialog.locator(".close").click();
          else await page.keyboard.press("Escape");
          await dialog.waitFor({ state: "detached" });
          assert.equal(await card.evaluate((node) => node === document.activeElement), true);
        }
        assert.equal(await page.locator(".project-card small, .arrow").count(), 0, "no tech tags or arrows");
        await page.locator(".kind-filters button", { hasText: "Strumenti" }).click();
        assert.equal(await cards.count(), 3);
        await page.locator(".kind-filters button", { hasText: "Esperimenti" }).click();
        assert.equal(await cards.count(), 2);
        await page.locator(".tags button", { hasText: "AWS" }).click();
        assert.equal(await cards.count(), 1);
        assert.equal(await cards.locator("strong").innerText(), "Seenary");
        await page.locator(".tech-chip").click();
        assert.equal(await cards.count(), 8);
        await page.locator(".kind-filters button", { hasText: "Tutti" }).click();
        assert.equal(await cards.count(), 8);
        await page.locator("#skills summary").first().click();
        await page.locator(".tags button", { hasText: "Python" }).first().click();
        assert.equal(await cards.locator("strong").innerText(), "Exobabel");
      } else {
        const project = page.locator(".stage.current h3");
        const choices = page.locator(".choices button");
        assert.equal(await choices.count(), 8);
        assert.equal(await project.textContent(), "Miralia");
        assert.equal(await page.locator(".architecture, .filters select").count(), 0);
        for (let i = 0; i < 8; i++) {
          await choices.nth(i).click();
          assert.equal(await choices.nth(i).getAttribute("aria-pressed"), "true");
          await page.locator(".stage.current img").evaluate((img) => img.decode());
          assert.equal(await page.locator(".stage.current a.bar").getAttribute("target"), "_blank");
          assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true);
        }
        await page.locator(".controls button").last().click();
        assert.equal(await project.textContent(), "Miralia");
        if ([390, 669, 871].includes(width)) {
          const session = await page.context().newCDPSession(page);
          await page.locator(".deck").scrollIntoViewIfNeeded();
          const { x, y, width: w } = await page.locator(".deck").boundingBox();
          for (const [type, offset] of [
            ["touchStart", 0],
            ["touchMove", 50],
            ["touchMove", 100],
            ["touchEnd", 0],
          ]) {
            await session.send("Input.dispatchTouchEvent", {
              type,
              touchPoints: type === "touchEnd" ? [] : [{ x: x + w / 2 - offset, y: y + 45 }],
            });
          }
          assert.equal(await project.textContent(), "Go-No-Go");
        }
        await page.locator(".pills button", { hasText: "Strumenti" }).click();
        assert.equal(await choices.count(), 3);
        await page.locator(".pills button", { hasText: "Tutti" }).click();
        assert.equal(await choices.count(), 8);
        await page.locator("#skills summary").last().click();
        await page.locator(".tags button", { hasText: "AWS" }).click();
        assert.equal(await choices.count(), 1);
        assert.equal(await project.textContent(), "Seenary");
        await page.locator(".pills .tech-chip").click();
        assert.equal(await choices.count(), 8);
      }
      await page.locator(".copy-btn").click();
      await page.getByText("Indirizzo copiato", { exact: true }).waitFor();
      await page.locator(".cmd-trigger").click();
      await page.locator(".cmd-input").fill("Go-No-Go");
      await page.keyboard.press("Enter");
      await page.locator(".cmd-dialog").waitFor({ state: "detached" });
      if (desktop) {
        await page.locator(".project-dialog").waitFor();
        assert.equal(await page.locator(".project-dialog h2").textContent(), "Go-No-Go");
        await page.keyboard.press("Escape");
        await page.locator(".project-dialog").waitFor({ state: "detached" });
      } else assert.equal(await page.locator(".stage.current h3").textContent(), "Go-No-Go");
      await page.emulateMedia({ colorScheme: "dark" });
      await page.locator("html[data-theme=dark]").waitFor();
      await page.emulateMedia({ colorScheme: "light" });
      await page.locator("html[data-theme=light]").waitFor();
      if (!(await page.locator(".lang").isVisible())) await page.locator(".menu").tap();
      await page.locator(".lang").click();
      await page.locator("input[value=dark]").check();
      await page.reload({ waitUntil: "load" });
      assert.equal(await page.locator("html").getAttribute("lang"), "en");
      assert.equal(await page.locator("html").getAttribute("data-theme"), "dark");
      assert.doesNotMatch(await page.locator("#about").innerText(), /Languages|Native/i);
      assert.match(await page.locator("#about").innerText(), /Computer Engineering/);
      assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true);
      if (!(await page.locator(".lang").isVisible())) await page.locator(".menu").tap();
      await page.locator(".lang").click();
      await page.locator("input[value=system]").check();
      assert.equal(await page.locator("html").getAttribute("data-theme"), "light");
      if (await page.locator(".menu[aria-expanded=true]").isVisible()) await page.locator(".menu").tap();

      // Images loaded & contact mailto valid
      const broken = await page.locator("img:visible").evaluateAll(async (images) => {
        images.forEach((img) => {
          img.loading = "eager";
        }); // off-screen lazy images would never load
        await Promise.all(images.map((img) => img.decode().catch(() => {})));
        return images.filter((img) => !img.naturalWidth).map((img) => img.src);
      });
      assert.deepEqual(broken, []);
      assert.equal(
        await page.locator("#contact a.email").getAttribute("href"),
        "mailto:taiwo.o.solomon@gmail.com",
      );
      assert.deepEqual(errors, []);

      if (output && (width === 1440 || width === 390)) {
        await page.evaluate(() => window.scrollTo(0, 0));
        await page.waitForTimeout(300);
        await page.screenshot({ path: path.join(output, mobile ? "mobile-home.png" : "desktop-home.png") });
      }
      console.log(
        `PASS ${width}px: layout, filters, kinds, skills cross-filter, education, cmd palette, i18n/theme, contact`,
      );
      await page.close();
    }
  } finally {
    await browser.close();
  }
})().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
