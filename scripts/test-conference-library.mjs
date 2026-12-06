import assert from 'node:assert/strict';
import { before, after, test } from 'node:test';
import { readFile, access, mkdir } from 'node:fs/promises';
import path from 'node:path';
import { chromium } from 'playwright';

const base = process.env.CONFERENCE_URL ?? 'http://127.0.0.1:4327';
const conferenceUrl = `${base}/events/dotnetconf2026`;
const archive = JSON.parse(await readFile(new URL('../src/data/dotnetconf2026/index.json', import.meta.url), 'utf8'));
let browser;
before(async () => { browser = await chromium.launch({ headless: true }); });
after(async () => { await browser?.close(); });

test('Resources shows the same conference archives and links as Events', async () => {
  const page = await browser.newPage();
  try {
    assert.equal((await page.goto(`${base}/resources`)).status(), 200);
    const section = page.locator('section[aria-labelledby="events-heading"]');
    assert.equal(await section.getByRole('heading', { name: 'Events', level: 2 }).count(), 1);
    assert.equal(await section.getByRole('heading', { name: 'Conference archives', level: 3 }).count(), 1);
    assert.equal(await section.getByText('Conference notes, transcripts, and recordings.').count(), 1);
    const resourcesEntries = await section.locator('.resource-entry').allInnerTexts();
    const resourcesLinks = await section.locator('.resource-entry a').evaluateAll((links) => links.map((link) => link.getAttribute('href')));
    assert.equal(resourcesEntries.length, 3);
    assert.equal(await section.getByRole('link', { name: 'Browse event archives' }).count(), 0);
    await page.goto(`${base}/events`);
    const eventsSection = page.locator('section[aria-labelledby="archives-heading"]');
    assert.deepEqual(await eventsSection.locator('.resource-entry').allInnerTexts(), resourcesEntries);
    assert.deepEqual(await eventsSection.locator('.resource-entry a').evaluateAll((links) => links.map((link) => link.getAttribute('href'))), resourcesLinks);
    await page.goto(`${base}/resources`);
    await page.getByRole('link', { name: 'Blazor', exact: true }).click();
    assert.equal(page.url(), `${conferenceUrl}?topic=web`);
    await page.waitForSelector('[data-topic="web"][aria-pressed="true"]');
    assert.equal(await page.locator('[data-session]:visible').count(), archive.sessions.filter((session) => session.topics.includes('web')).length);
  } finally { await page.close(); }
});

test('legacy links redirect to the canonical archive while preserving query parameters', async () => {
  const slug = archive.sessions[0].slug;
  for (const [oldSuffix, newSuffix] of [
    ['', ''],
    ['/?q=dotnet&topic=language', '?q=dotnet&topic=language'],
    ['/index.html', ''],
    [`/${slug}`, `/${slug}`],
    [`/${slug}/index.html`, `/${slug}`],
  ]) {
    const response = await fetch(`${base}/dotnetconf2026${oldSuffix}`, { redirect: 'manual' });
    assert.equal(response.status, 308, oldSuffix);
    const location = new URL(response.headers.get('location'), base);
    const expected = new URL(`${conferenceUrl}${newSuffix}`);
    location.searchParams.sort();
    expected.searchParams.sort();
    assert.equal(location.href, expected.href);
  }
  assert.equal((await fetch(`${conferenceUrl}/missing-session`)).status, 404);
});

test('all imported summaries and public assets are persistent and have no local links', async () => {
  assert.equal(archive.sessions.length, 43);
  for (const session of archive.sessions) {
    const markdown = await readFile(new URL(`../src/data/dotnetconf2026/${session.slug}.md`, import.meta.url), 'utf8');
    assert.doesNotMatch(markdown, /file:\/\/\//);
    assert.ok(session.topics.length > 0);
    for (const url of [session.notesUrl, session.transcriptUrl, ...session.gallery.map((image) => image.src)]) {
      await access(new URL(`../public${url}`, import.meta.url));
    }
    const response = await fetch(`${conferenceUrl}/${session.slug}`, { redirect: 'manual' });
    assert.equal(response.status, 200, session.slug);
    const html = await response.text();
    assert.doesNotMatch(html, /(?:href|src)="file:/);
    assert.match(html, /AI-generated/);
  }
  assert.equal(archive.sessions[3].thumbnail, null);
  assert.equal(archive.sessions[3].gallery.length, 0);
  assert.match(await readFile(new URL('../src/data/dotnetconf2026/04-aspnetcore-blazor-dotnet11.md', import.meta.url), 'utf8'), /Screenshot not supplied/);
});

test('search combines full-note words, topics and session type, with reset and URL state', async () => {
  const page = await browser.newPage();
  try {
    await page.goto(conferenceUrl);
    const visible = page.locator('[data-session]:visible');
    assert.equal(await visible.count(), 43);
    await page.locator('[data-topic="web"]').click();
    assert.equal(await visible.count(), archive.sessions.filter((session) => session.topics.includes('web')).length);
    assert.match(page.url(), /topic=web/);
    assert.equal(await page.locator('[data-topic="web"]').getAttribute('aria-pressed'), 'true');
    await page.locator('#session-search').fill('virtualize');
    const expected = archive.sessions.filter((session) => session.topics.includes('web') && session.searchText.toLowerCase().includes('virtualize')).length;
    assert.ok(expected > 0);
    assert.equal(await visible.count(), expected);
    await page.locator('#session-kind').selectOption('Keynote');
    assert.equal(await visible.count(), 0);
    assert.equal(await page.locator('[data-session-empty]').isVisible(), true);
    await page.locator('[data-session-empty] [data-reset]').click();
    assert.equal(await visible.count(), 43);
    assert.equal(new URL(page.url()).search, '');
    await page.locator('#session-sort').selectOption('duration');
    const durations = await visible.evaluateAll((cards) => cards.map((card) => Number(card.dataset.duration)));
    assert.deepEqual(durations, [...durations].sort((a, b) => a - b));
    await page.goto(`${conferenceUrl}?topic=security&type=Session&q=nuget&sort=title`);
    assert.equal(await visible.count(), archive.sessions.filter((session) => session.topics.includes('security') && session.kind === 'Session' && `${session.title} ${session.speakers} ${session.searchText}`.toLowerCase().includes('nuget')).length);
    await page.locator('#session-search').fill('no-such-session-987654');
    assert.equal(await visible.count(), 0);
    await page.locator('[data-session-empty] [data-reset]').click();
    await page.locator('.conference-main h1').click();
    await page.keyboard.press('/');
    assert.equal(await page.locator('#session-search').evaluate((input) => input === document.activeElement), true);
  } finally { await page.close(); }
});

test('reading pages expose working contents, screenshots and source downloads', async () => {
  const page = await browser.newPage();
  try {
    await page.goto(`${conferenceUrl}/03-whats-new-in-csharp`);
    assert.equal(await page.locator('.conference-main h1').count(), 1);
    assert.match(await page.locator('.conference-main h1').innerText(), /new in C#/);
    const anchors = await page.locator('.session-contents a').evaluateAll((links) => links.map((link) => document.getElementById(link.getAttribute('href').slice(1)) !== null));
    assert.ok(anchors.length > 3);
    assert.ok(anchors.every(Boolean));
    const transcript = await page.locator('a[download]').first().getAttribute('href');
    assert.equal((await fetch(`${base}${transcript}`)).status, 200);
    assert.equal(await page.locator('.session-notes pre code').count() > 0, true);
    await page.goto(`${conferenceUrl}/04-aspnetcore-blazor-dotnet11`);
    assert.match(await page.locator('.session-gallery').innerText(), /not included/);
    assert.equal(await page.locator('.session-notes img').count(), 0);
  } finally { await page.close(); }
});

test('without JavaScript, sessions and reading content remain accessible', async () => {
  const context = await browser.newContext({ javaScriptEnabled: false });
  const page = await context.newPage();
  try {
    await page.goto(conferenceUrl);
    assert.equal(await page.locator('[data-session]:visible').count(), 43);
    assert.equal(await page.locator('[data-session-controls]').isVisible(), false);
    await page.goto(`${conferenceUrl}/43-dotnet-and-foundry`);
    assert.match(await page.locator('.session-notes').innerText(), /Executive Summary/);
  } finally { await context.close(); }
});

test('desktop, mobile and themes have no overflow or broken images', async () => {
  const shots = process.env.CONFERENCE_SHOTS;
  if (shots) await mkdir(shots, { recursive: true });
  for (const [name, width, theme, route] of [
    ['desktop', 1440, 'light', ''],
    ['mobile', 390, 'light', ''],
    ['dark', 1440, 'dark', ''],
    ['reading-mobile', 390, 'light', '/03-whats-new-in-csharp'],
  ]) {
    const context = await browser.newContext({ viewport: { width, height: 1000 }, reducedMotion: 'reduce' });
    await context.addInitScript((theme) => localStorage.setItem('theme', theme), theme);
    const page = await context.newPage();
    try {
      await page.goto(`${conferenceUrl}${route}`);
      await page.evaluate(async () => {
        await document.fonts.ready;
        await Promise.all([...document.querySelectorAll('.conference-main img')].map((image) => {
          image.loading = 'eager';
          return image.decode();
        }));
      });
      await page.addStyleTag({ content: 'astro-dev-toolbar { display: none !important; }' });
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth > innerWidth);
      assert.equal(overflow, false, `${name} has horizontal overflow`);
      assert.equal(await page.locator('.conference-main img').evaluateAll((images) => images.every((image) => image.complete && image.naturalWidth > 0)), true);
      if (shots) await page.screenshot({ path: path.join(shots, `${name}.png`), fullPage: true });
    } finally { await context.close(); }
  }
});
