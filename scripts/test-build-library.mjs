import assert from 'node:assert/strict';
import { access, readFile } from 'node:fs/promises';
import { before, after, test } from 'node:test';
import { chromium } from 'playwright';

const base = process.env.CONFERENCE_URL ?? 'http://127.0.0.1:4327';
const route = `${base}/events/build2026`;
const archive = JSON.parse(await readFile(new URL('../src/data/build2026/index.json', import.meta.url), 'utf8'));
const slides = JSON.parse(await readFile(new URL('../src/data/build2026/slides.json', import.meta.url), 'utf8'));
let browser;
before(async () => { browser = await chromium.launch({ headless: true }); });
after(async () => { await browser?.close(); });

test('all supplied sessions and public assets are present', async () => {
  assert.equal(archive.sessions.length, 461);
  assert.equal(new Set(archive.sessions.map((session) => session.slug)).size, 461);
  assert.equal(archive.sessions.filter((session) => session.summary).length, 218);
  for (const session of archive.sessions) {
    assert.doesNotMatch(session.summary, /file:\/\/|[A-Za-z]:\\/);
    for (const url of [session.notesUrl, session.transcriptUrl, session.thumbnail?.src, ...session.gallery.map((image) => image.src)].filter(Boolean)) {
      await access(new URL(`../public${url}`, import.meta.url));
    }
    if (session.videoUrl) assert.match(session.videoUrl, /^https:\/\/medius\.microsoft\.com\//);
  }
});

test('catalog is discoverable and filters combine without JavaScript', async () => {
  const context = await browser.newContext({ javaScriptEnabled: false });
  const page = await context.newPage();
  try {
    await page.goto(`${base}/events`);
    await page.getByRole('link', { name: 'Microsoft Build 2026', exact: true }).click();
    assert.equal(await page.locator('[data-build-session]').count(), 24);
    await page.locator('#session-search').fill('copilot');
    await page.locator('#build-resource').selectOption('notes');
    await page.getByRole('button', { name: 'Find sessions' }).click();
    const expected = archive.sessions.filter((session) => session.notesUrl && `${session.code} ${session.title} ${session.speakers} ${session.description} ${session.summary} ${session.topics.join(' ')}`.normalize('NFKC').toLowerCase().includes('copilot'));
    assert.ok(expected.length > 24);
    assert.match(await page.locator('[data-build-count]').innerText(), new RegExp(`^${expected.length} of`));
    await page.getByRole('link', { name: 'Next', exact: true }).click();
    assert.equal(new URL(page.url()).searchParams.get('q'), 'copilot');
    assert.equal(new URL(page.url()).searchParams.get('resource'), 'notes');
    assert.equal(await page.locator('[data-build-session]').first().getAttribute('data-code'), expected[24].code);
    await page.goto(`${route}?q=not-a-real-session-987`);
    assert.equal(await page.getByRole('heading', { name: 'No matching sessions' }).count(), 1);
  } finally { await context.close(); }
});

test('reading pages, missing resources, social preview and screenshot dialog', async () => {
  const page = await browser.newPage();
  const recorded = archive.sessions.find((session) => session.summary && session.transcriptUrl && session.videoUrl && session.gallery.length);
  const missing = archive.sessions.find((session) => !session.summary && !session.videoUrl && slides[session.code]);
  try {
    await page.goto(`${route}/${recorded.slug}`);
    assert.equal(await page.locator('.conference-main h1').count(), 1);
    assert.equal(await page.getByRole('link', { name: /Watch recording/ }).getAttribute('href'), recorded.videoUrl);
    for (const url of [recorded.notesUrl, recorded.transcriptUrl, recorded.gallery[0].src]) assert.equal((await fetch(`${base}${url}`)).status, 200);
    assert.ok((await page.locator('.session-contents a').evaluateAll((links) => links.map((link) => Boolean(document.getElementById(link.getAttribute('href').slice(1)))))).every(Boolean));
    await page.locator('.session-gallery figure a').first().click();
    assert.equal(await page.getByRole('dialog', { name: 'Screenshot preview' }).isVisible(), true);
    await page.keyboard.press('Escape');
    assert.equal(await page.getByRole('dialog', { name: 'Screenshot preview' }).isVisible(), false);
    await page.goto(`${route}/${missing.slug}`);
    assert.match(await page.locator('.session-notes').innerText(), /No recording link was included/);
    assert.equal((await fetch(`${route}/not-a-session`)).status, 404);
    assert.match(await (await fetch(route)).text(), /property="og:image"[^>]*\/social\/build-2026\.png/);
  } finally { await page.close(); }
});

test('verified slide downloads appear on session pages and can be filtered without JavaScript', async () => {
  const context = await browser.newContext({ javaScriptEnabled: false });
  const page = await context.newPage();
  try {
    assert.equal(Object.keys(slides).length, 68);
    for (const [code, url] of Object.entries(slides)) {
      assert.ok(archive.sessions.some((session) => session.code === code));
      assert.match(url, /^https:\/\/medius\.microsoft\.com\/video\/asset\/PPT\/[0-9a-f-]+$/);
    }
    assert.equal(slides.BRK201, 'https://medius.microsoft.com/video/asset/PPT/c3a80714-e18b-4cd1-b75c-92204129a14d');
    for (const code of ['BRK201', 'BRK206', 'LAB500']) {
      await page.goto(`${route}/${code.toLowerCase()}`);
      assert.equal(await page.getByRole('link', { name: 'Download slides (PPTX)' }).getAttribute('href'), slides[code]);
    }
    await page.goto(`${route}/brk209`);
    assert.equal(await page.getByRole('link', { name: 'Download slides (PPTX)' }).count(), 0);
    await page.goto(route);
    await page.locator('#build-resource').selectOption('slides');
    await page.getByRole('button', { name: 'Find sessions' }).click();
    assert.match(await page.locator('[data-build-count]').innerText(), /^68 of 225 sessions/);
    assert.equal(await page.locator('[data-build-session]').count(), 24);
    assert.ok(await page.locator('[data-build-session]').first().getByRole('link', { name: /^Slides/ }).count());
    await page.getByRole('link', { name: 'Next', exact: true }).click();
    assert.equal(new URL(page.url()).searchParams.get('resource'), 'slides');
    assert.equal(new URL(page.url()).searchParams.get('page'), '2');
  } finally { await context.close(); }
});

test('resource-free sessions are excluded while slides-only labs remain accessible', async () => {
  const context = await browser.newContext({ javaScriptEnabled: false });
  const page = await context.newPage();
  try {
    await page.goto(route);
    assert.match(await page.locator('[data-build-count]').innerText(), /^225 of 225 sessions/);
    await page.goto(`${route}?q=KEY01-O1`);
    assert.equal(await page.locator('[data-build-session]').count(), 0);
    assert.equal((await fetch(`${route}/key01-o1`)).status, 404);
    await page.goto(`${route}?resource=no-recording`);
    assert.match(await page.locator('[data-build-count]').innerText(), /^6 of 225 sessions/);
    const codes = await page.locator('[data-build-session]').evaluateAll((items) => items.map((item) => item.getAttribute('data-code')));
    assert.deepEqual(codes.sort(), ['LAB500', 'LAB502', 'LAB512', 'LAB513', 'LAB514', 'LAB540']);
    await page.goto(`${route}/lab500`);
    assert.equal(await page.getByRole('link', { name: 'Download slides (PPTX)' }).getAttribute('href'), slides.LAB500);
    assert.equal((await fetch(`${route}/brk201`)).status, 200);
  } finally { await context.close(); }
});

test('catalog stays usable at desktop and mobile widths', async () => {
  for (const width of [1440, 768, 390]) {
    const page = await browser.newPage({ viewport: { width, height: 900 }, reducedMotion: 'reduce' });
    try {
      await page.goto(route);
      assert.equal(await page.evaluate(() => document.documentElement.scrollWidth > innerWidth), false);
      assert.equal(await page.locator('#session-search').isVisible(), true);
      assert.equal(await page.locator('#build-topic').isVisible(), true);
    } finally { await page.close(); }
  }
});
