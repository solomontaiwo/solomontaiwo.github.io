// Run with Playwright available in NODE_PATH; no production dependency is required.
const { chromium } = require('playwright');
const assert = require('node:assert/strict');
const path = require('node:path');
const fs = require('node:fs');

// Every row of the project grid must reach both edges: no empty cells.
async function assertNoGridHoles(page, label) {
  const rows = await page.evaluate(() => {
    const grid = document.querySelector('#project-grid').getBoundingClientRect();
    const byRow = new Map();
    document.querySelectorAll('.project-card').forEach((card) => {
      const r = card.getBoundingClientRect();
      const key = card.offsetTop; // unaffected by the hover lift transform
      const row = byRow.get(key) || { left: Infinity, right: -Infinity };
      row.left = Math.min(row.left, r.left);
      row.right = Math.max(row.right, r.right);
      byRow.set(key, row);
    });
    return { grid: { left: grid.left, right: grid.right }, rows: [...byRow.values()] };
  });
  for (const row of rows.rows) {
    assert.equal(Math.abs(row.left - rows.grid.left) <= 2 && Math.abs(row.right - rows.grid.right) <= 2, true, `Project grid row has a hole (${label}): ${JSON.stringify(rows)}`);
  }
}

(async () => {
  const browser = await chromium.launch({
    headless: true,
    ...(process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : {}),
  });
  const output = process.env.SCREENSHOT_DIR;
  if (output) fs.mkdirSync(output, { recursive: true });

  try {
    // [width, height]: includes the iPhone Duo inner display (landscape ~871x547, portrait 669x951)
    for (const [width, height] of [[2560, 1440], [1920, 1080], [1440, 960], [1024, 960], [871, 547], [768, 960], [669, 951], [390, 960], [320, 960]]) {
      const gridCols = width >= 1680 ? 4 : width >= 1000 ? 3 : width >= 560 ? 2 : 1;
      const initial = gridCols > 1 ? 7 : 3; // multi-column grids show every project; single column starts with 3
      const mobile = width <= 720;
      const page = await browser.newPage({ viewport: { width, height }, locale: 'it-IT', colorScheme: 'light', reducedMotion: 'reduce' });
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

      // Projects: compact first row initially (Go-No-Go flagship + 2, or + 3 on large displays), expandable to all 7
      assert.equal(await page.locator('.project-card').count(), initial);
      assert.equal(await page.locator('.project-card.is-flagship h3').textContent(), 'Go-No-Go');
      if (gridCols === 1) {
        await page.locator('.projects-toggle-btn').click();
        assert.equal(await page.locator('.project-card').count(), 7);
        await page.locator('.projects-toggle-btn').click();
        assert.equal(await page.locator('.project-card').count(), initial);
      } else {
        assert.equal(await page.locator('.projects-toggle-btn').count(), 0, 'No "show more" toggle on multi-column grids');
        await assertNoGridHoles(page, `all projects at ${width}px`);
      }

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
      if (gridCols > 1) await assertNoGridHoles(page, `Cloud filter at ${width}px`);
      await page.getByRole('button', { name: 'In evidenza' }).click();
      assert.equal(await page.locator('.project-card').count(), initial);

      // Skill-to-project cross filtering
      const awsSkill = page.locator('#skills button.skill-chip', { hasText: 'AWS' }).first();
      await awsSkill.scrollIntoViewIfNeeded();
      await awsSkill.click();
      assert.equal(await page.locator('.project-card').count(), 1);
      await page.locator('.active-skill-pill').click();
      assert.equal(await page.locator('.project-card').count(), initial);

      // Copy email feedback
      const copyBtn = page.locator('.copy-btn:visible, .contact-btn-copy:visible').first(); // hero button on narrow screens, contact tile on wide ones
      await copyBtn.scrollIntoViewIfNeeded();
      await copyBtn.click();
      assert.equal(await copyBtn.textContent().then((t) => /Email copiata|Indirizzo copiato/.test(t)), true);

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
      assert.equal(box.y >= 0 && box.y + box.height <= height + 1, true, `Dialog fits viewport height at ${width}x${height}`);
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
        images.forEach((img) => { img.loading = 'eager'; }); // off-screen lazy images would never load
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
