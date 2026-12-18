import assert from 'node:assert/strict';
import { after, before, test } from 'node:test';
import { chromium } from 'playwright';
import sharp from 'sharp';

const base = process.env.SPEAKER_URL ?? 'http://127.0.0.1:4321';
let browser;
before(async () => { browser = await chromium.launch(); });
after(async () => { await browser?.close(); });

test('invitation preserves the selected talk and contact details until Formspree accepts them', async (t) => {
  const page = await browser.newPage({ reducedMotion: 'reduce', serviceWorkers: 'block' });
  t.after(() => page.close());
  const talk = 'C# & .NET: "A+B" <intro> / Zürich?';
  const submissions = [];
  await page.route('**/*', async (route) => {
    const request = route.request();
    if (request.method() !== 'POST') return route.continue();
    submissions.push(request.postDataBuffer().toString());
    await route.fulfill({
      status: submissions.length === 1 ? 422 : 200,
      headers: { 'Access-Control-Allow-Origin': '*' },
      json: { ok: submissions.length > 1 },
    });
  });
  await page.goto(`${base}/invite?${new URLSearchParams({ kind: 'conference', talk })}`);
  assert.equal(await page.locator('#topic').inputValue(), talk);
  const submit = page.getByRole('button', { name: 'Send invitation' });
  await submit.click();
  assert.equal(submissions.length, 0);
  await page.getByText('Podcast or livestream', { exact: true }).click();
  await page.getByLabel('Show name or link').fill('Developer radio');
  await page.getByLabel('Your name').fill('Example organiser');
  await page.getByLabel('Email', { exact: true }).fill('organiser@example.com');
  await submit.click();
  await page.locator('#invite-status').getByText(/try again/).waitFor();
  assert.equal(await page.locator('#topic').inputValue(), talk);
  assert.equal(await page.locator('#event').inputValue(), 'Developer radio');
  assert.ok(submissions[0].includes(talk));
  assert.ok(submissions[0].includes('podcast'));
  await submit.click();
  await page.locator('#invite-status').getByText(/Sent\./).waitFor();
  assert.equal(await page.locator('#email').inputValue(), '');
  assert.equal(await page.locator('#event-prompt').textContent(), 'Event name and location');
});

test('the bio selector copies the displayed version and reports denied clipboard access', async (t) => {
  const page = await browser.newPage({ reducedMotion: 'reduce' });
  t.after(() => page.close());
  await page.goto(`${base}/press-kit`);
  await page.evaluate(() => {
    Object.defineProperty(navigator, 'clipboard', {
      value: { writeText: async (text) => { window.copied = text; } },
    });
  });
  await page.getByRole('radio', { name: 'Short' }).press('ArrowRight');
  const copy = page.getByRole('button', { name: 'Copy bio' });
  await copy.click();
  const bio = await page.locator('#bio-medium').innerText();
  assert.equal(await page.evaluate(() => window.copied), bio);
  assert.equal(await page.locator('.bio .measure:visible').innerText(), `${bio.split(/\s+/).length} words`);
  await page.evaluate(() => { navigator.clipboard.writeText = async () => { throw new Error('Denied'); }; });
  await copy.click();
  await page.locator('#copy-status').getByText(/manually/).waitFor();
});

test('without JavaScript, workshop prefills and per-photo crop downloads still work', async (t) => {
  const page = await browser.newPage({ javaScriptEnabled: false, viewport: { width: 320, height: 720 } });
  t.after(() => page.close());
  await page.goto(`${base}/invite?workshop=GitHub%20%26%20Azure`);
  assert.ok(await page.getByRole('radio', { name: 'Workshop or training' }).isChecked());
  assert.equal(await page.locator('#topic').inputValue(), 'GitHub & Azure');
  assert.equal(await page.locator('#invite-form').getAttribute('method'), 'POST');
  await page.goto(`${base}/press-kit`);
  await page.getByText('Long', { exact: true }).click();
  assert.ok(await page.locator('#bio-long').isVisible());
  assert.equal(await page.getByRole('button', { name: 'Copy bio' }).count(), 0);
  const first = page.locator('#photos fieldset').first();
  const second = page.locator('#photos fieldset').nth(1);
  const initial = await second.getByRole('link').getAttribute('href');
  for (const [label, ratio] of [['Full', 3 / 2], ['1:1', 1], ['4:5', 4 / 5], ['16:9', 16 / 9]]) {
    await first.getByText(label, { exact: true }).click();
    const preview = await first.getByRole('img').boundingBox();
    assert.ok(Math.abs(preview.width / preview.height - ratio) < 0.01, label);
    const url = new URL(await first.getByRole('link').getAttribute('href'), base);
    const response = await page.request.get(url.href);
    const { width, height } = await sharp(await response.body()).metadata();
    assert.equal(width / height, ratio);
    assert.equal(await first.locator('.measure:visible').innerText(), `${width} × ${height}`);
    assert.equal(await second.getByRole('link').getAttribute('href'), initial);
  }
});
