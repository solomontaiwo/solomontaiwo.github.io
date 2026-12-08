// Run with Playwright available in NODE_PATH; no production dependency is required.
const { chromium } = require('playwright');
const assert = require('node:assert/strict');
const path = require('node:path');
const fs = require('node:fs');

(async () => {
  const browser = await chromium.launch({
    headless: true,
    ...(process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : {}),
  });
  const output = process.env.SCREENSHOT_DIR;
  if (output) fs.mkdirSync(output, { recursive: true });

  try {
    for (const width of [1440, 1024, 768, 390, 320]) {
      const mobile = width <= 720;
      const page = await browser.newPage({ viewport: { width, height: 960 }, locale: 'it-IT', colorScheme: 'light', reducedMotion: 'reduce' });
      const errors = [];
      page.on('pageerror', (error) => errors.push(error.message));
      await page.goto(process.env.SITE_URL || 'http://127.0.0.1:3000/', { waitUntil: 'networkidle' });
      await page.evaluate(() => document.fonts.ready);

      assert.equal(await page.locator('html').getAttribute('lang'), 'it');
      assert.equal(await page.locator('a[href$=".pdf"]').count(), 0, 'No CV download link');
      assert.equal(await page.locator('.site-header').textContent().then((t) => t.includes('Torino')), false, 'No personal location in header');
      assert.equal(await page.locator('.hero-bento').textContent().then((t) => t.includes('Torino')), false, 'No personal location in hero');
      assert.equal(await page.locator('#experience').count(), 0, 'No CV-style work history section');
      assert.equal(await page.locator('.stack-track').count(), 4, 'Four technical stack tracks');
      assert.equal(await page.locator('.language-pills li').count(), 3, 'Three spoken languages');
      assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true, `No horizontal overflow at ${width}px`);

      // Projects: compact 3 visible initially (Go-No-Go flagship + 2), expandable to all 7
      assert.equal(await page.locator('.project-card').count(), 3);
      assert.equal(await page.locator('.project-card.is-flagship h3').textContent(), 'Go-No-Go');
      await page.locator('.projects-toggle-btn').click();
      assert.equal(await page.locator('.project-card').count(), 7);
      await page.locator('.projects-toggle-btn').click();
      assert.equal(await page.locator('.project-card').count(), 3);

      // Inline architecture drawer on Go-No-Go
      const archBtn = page.locator('.project-card.is-flagship .arch-toggle-btn');
      await archBtn.click();
      assert.equal(await archBtn.getAttribute('aria-expanded'), 'true');
      assert.equal(await page.locator('#flagship-arch-drawer').isVisible(), true);
      await archBtn.click();
      assert.equal(await archBtn.getAttribute('aria-expanded'), 'false');

      // Category filtering shows all matching projects immediately
      await page.getByRole('button', { name: 'Cloud & Edge' }).click();
      assert.equal(await page.locator('.project-card').count(), 6);
      await page.getByRole('button', { name: 'In evidenza' }).click();
      assert.equal(await page.locator('.project-card').count(), 3);

      // Skill-to-project cross filtering
      const awsSkill = page.locator('#skills button.skill-chip', { hasText: 'AWS' }).first();
      await awsSkill.scrollIntoViewIfNeeded();
      await awsSkill.click();
      assert.equal(await page.locator('.project-card').count(), 1);
      await page.locator('.active-skill-pill').click();
      assert.equal(await page.locator('.project-card').count(), 3);

      // Copy email feedback
      const copyBtn = page.locator('.hero-actions .copy-btn');
      await copyBtn.scrollIntoViewIfNeeded();
      await copyBtn.click();
      assert.equal(await copyBtn.textContent().then((t) => t.includes('Email copiata')), true);

      // Portrait FLIP viewer
      await page.evaluate(() => window.scrollTo(0, 0));
      await page.locator('.avatar-button').click();
      await page.locator('.photo-large').waitFor();
      await page.waitForTimeout(600);
      assert.equal((await page.locator('.photo-large').boundingBox()).width > 240, true);
      await page.keyboard.press('Escape');
      await page.locator('.photo-overlay').waitFor({ state: 'detached' });

      // Project details dialog / mobile sheet
      const opener = page.locator('.project-open').first();
      await opener.scrollIntoViewIfNeeded();
      await opener.click();
      const dialog = page.getByRole('dialog');
      await dialog.waitFor();
      await page.waitForTimeout(350);
      const firstTitle = await dialog.locator('h2').textContent();
      assert.equal(await dialog.locator('a.dialog-cta').getAttribute('target'), '_blank');
      await dialog.getByRole('button', { name: 'Progetto successivo' }).click();
      assert.notEqual(await dialog.locator('h2').textContent(), firstTitle);
      const box = await dialog.boundingBox();
      assert.equal(box.x >= 0 && box.x + box.width <= width + 1, true, 'Dialog fits viewport');
      await page.keyboard.press('Escape');
      await dialog.waitFor({ state: 'detached' });

      // Command Palette
      await page.evaluate(() => window.scrollTo(0, 0));
      await page.locator('.cmd-trigger').click();
      await page.locator('.cmd-dialog').waitFor();
      await page.locator('.cmd-input').fill('Go-No-Go');
      assert.equal(await page.locator('.cmd-item').count() >= 1, true);
      await page.keyboard.press('Escape');
      await page.locator('.cmd-dialog').waitFor({ state: 'detached' });

      // Settings popover: language + theme persistence
      await page.locator('.settings-btn').click();
      await page.locator('.settings-popover').waitFor();
      await page.getByRole('button', { name: 'English' }).click();
      await page.getByRole('button', { name: 'Dark' }).click();
      await page.keyboard.press('Escape');
      await page.locator('.settings-popover').waitFor({ state: 'detached' });
      assert.equal(await page.locator('html').getAttribute('lang'), 'en');
      assert.equal(await page.locator('html').getAttribute('data-theme'), 'dark');
      await page.reload({ waitUntil: 'networkidle' });
      assert.equal(await page.locator('html').getAttribute('lang'), 'en');
      assert.equal(await page.locator('html').getAttribute('data-theme'), 'dark');
      assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true);

      // Reset to Italian & Light
      await page.locator('.settings-btn').click();
      await page.getByRole('button', { name: 'Italiano' }).click();
      await page.getByRole('button', { name: 'Chiaro' }).click();
      await page.keyboard.press('Escape');
      assert.equal(await page.locator('html').getAttribute('data-theme'), 'light');

      // Images loaded & contact mailto valid
      const broken = await page.locator('img:visible').evaluateAll(async (images) => {
        await Promise.all(images.map((img) => img.decode().catch(() => {})));
        return images.filter((img) => !img.naturalWidth).map((img) => img.src);
      });
      assert.deepEqual(broken, []);
      assert.equal(await page.locator('#contact a.contact-btn-primary').getAttribute('href'), 'mailto:taiwo.o.solomon@gmail.com');
      assert.deepEqual(errors, []);

      if (output && (width === 1440 || width === 390)) {
        await page.evaluate(() => window.scrollTo(0, 0));
        await page.waitForTimeout(300);
        await page.screenshot({ path: path.join(output, mobile ? 'mobile-home.png' : 'desktop-home.png') });
      }
      console.log(`PASS ${width}px: layout, filters, skills cross-filter, arch drawer, dialog, cmd palette, i18n/theme, contact`);
      await page.close();
    }
  } finally {
    await browser.close();
  }
})().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
