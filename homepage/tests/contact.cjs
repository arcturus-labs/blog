// Run against: python3 -m http.server 8001 -d homepage
const { chromium } = require('playwright');
const assert = require('node:assert/strict');
(async () => {
  const browser = await chromium.launch({ executablePath: process.env.CHROME_PATH || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome' });
  try {
    const page = await browser.newPage();
    const errors = [];
    page.on('pageerror', e => errors.push(e.message));
    for (const route of ['index.html', 'agentic-web.html', 'workflows.html', 'software-factories.html']) {
      await page.goto(`http://localhost:8001/${route}`);
      assert.equal(await page.locator('.services-grid article').count(), 3);
      assert.equal(await page.locator('.contact-options > div').count(), 3);
      assert.equal(await page.locator('#contact-form').count(), 0);
      await page.locator('.nav-call').click();
      assert.ok(page.url().endsWith('#contact'));
      for (const width of [1440, 390, 320]) {
        await page.setViewportSize({ width, height: 900 });
        assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), `${route}: overflow ${width}`);
      }
    }
    await page.locator('.direct-message-option a').click();
    assert.ok(page.url().endsWith('/contact.html'));
    let succeed = false;
    let submissions = 0;
    await page.route('https://forms.arcturus-labs.com/**', async route => {
      submissions++;
      assert.ok(route.request().postData().includes('Test message'));
      await route.fulfill({ status: succeed ? 200 : 500, contentType: 'application/json', body: JSON.stringify({ ok: succeed }) });
    });
    for (const [name, value] of Object.entries({ name: 'Test', email: 'test@example.com', subject: 'Mock only', message: 'Test message' })) {
      await page.locator(`#contact-form [name=${name}]`).fill(value);
    }
    await page.locator('#contact-form button').click();
    await page.locator('#contact-status[data-error]').waitFor();
    assert.equal(await page.locator('[name=message]').inputValue(), 'Test message');
    assert.equal(await page.locator('#contact-form button').isEnabled(), true);
    succeed = true;
    await page.locator('#contact-form button').click();
    await page.locator('#contact-success').waitFor({ state: 'visible' });
    assert.equal(await page.locator('#contact-form').isVisible(), false);
    assert.equal(await page.locator('#reply-email').textContent(), 'test@example.com');
    assert.equal(await page.locator('#success-title').evaluate(el => el === document.activeElement), true);
    assert.equal(submissions, 2);
    for (const width of [1440, 390, 320]) {
      await page.setViewportSize({ width, height: 900 });
      assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
    }
    await page.locator('#send-another').click();
    assert.equal(await page.locator('#contact-form').isVisible(), true);
    assert.equal(await page.locator('#contact-success').isVisible(), false);
    assert.equal(await page.locator('[name=message]').inputValue(), '');
    assert.deepEqual(errors, []);
    console.log('PASS: services/contact choices on four pages; navigation; mocked failure/retry/success; responsive overflow; no JS errors');
  } finally { await browser.close(); }
})().catch(e => { console.error(e); process.exit(1); });
