import assert from 'node:assert/strict';
import { readFile, access } from 'node:fs/promises';
import { before, after, test } from 'node:test';
import { chromium } from 'playwright';

const base = process.env.CONFERENCE_URL ?? 'http://127.0.0.1:4327';
const route = `${base}/events/ignite2026`;
const archive = JSON.parse(await readFile(new URL('../src/data/ignite2026/index.json', import.meta.url), 'utf8'));
let browser;
before(async () => { browser = await chromium.launch({ headless: true }); });
after(async () => { await browser?.close(); });
const hasNotes = archive.sessions.find((session) => session.notesUrl && session.slidesUrl && session.gallery.length);
const recorded = archive.sessions.find((session) => session.videoUrl);
const catalogOnly = archive.sessions.find((session) => !session.notesUrl && !session.videoUrl && !session.slidesUrl);

test('all catalog entries and resources persist without requiring the source folder', async () => {
  assert.equal(archive.sessions.length, 1381);
  assert.equal(new Set(archive.sessions.map((session) => session.slug)).size, 1381);
  assert.equal(archive.sessions.filter((session) => session.summary).length, 834);
  for (const session of archive.sessions.filter((session) => session.videoUrl)) {
    assert.ok(session.summary && session.transcriptUrl, `${session.code} is recorded and must have a summary and transcript`);
  }
  assert.equal(archive.sessions.filter((session) => session.machineTranscript).length, 4);
  await Promise.all(archive.sessions.map(async (session) => {
    assert.doesNotMatch(session.summary, /file:\/\/|[A-Za-z]:\\/);
    assert.doesNotMatch(session.summary, /^# /m, `${session.code} must not duplicate the page title`);
    for (const url of [session.notesUrl, session.transcriptUrl, ...session.gallery.map((image) => image.src)].filter(Boolean)) {
      await access(new URL(`../public${url}`, import.meta.url));
    }
    if (session.slidesUrl) assert.match(session.slidesUrl, /^https:\/\/medius\.microsoft\.com\/video\/asset\/PPT\//);
  }));
});

test('Events links to Ignite; filters combine and pagination preserves the search', async () => {
  const page = await browser.newPage();
  try {
    await page.goto(`${base}/events`);
    await page.getByRole('link', { name: 'Microsoft Ignite 2026', exact: true }).click();
    assert.equal(page.url(), route);
    assert.equal(await page.locator('[data-ignite-session]').count(), 24);
    await page.locator('#session-search').fill('copilot');
    await page.locator('#ignite-resource').selectOption('notes');
    await page.getByRole('button', { name: 'Find sessions' }).click();
    const expected = archive.sessions.filter((session) => session.notesUrl && `${session.code} ${session.title} ${session.speakers} ${session.description} ${session.summary} ${session.topics.join(' ')}`.toLowerCase().includes('copilot'));
    assert.ok(expected.length > 24);
    assert.match(await page.locator('[data-ignite-count]').innerText(), new RegExp(`^${expected.length} of`));
    await page.getByRole('link', { name: 'Next', exact: true }).click();
    assert.equal(new URL(page.url()).searchParams.get('page'), '2');
    assert.equal(new URL(page.url()).searchParams.get('q'), 'copilot');
    assert.equal(new URL(page.url()).searchParams.get('resource'), 'notes');
    assert.equal(await page.locator('[data-ignite-session]').first().getAttribute('data-code'), expected[24].code);
    await page.getByRole('link', { name: 'Clear filters', exact: true }).click();
    assert.equal(await page.locator('[data-ignite-session]').count(), 24);
  } finally { await page.close(); }
});

test('topic cards show catalog counts and toggle filters without JavaScript', async () => {
  const context = await browser.newContext({ javaScriptEnabled: false, reducedMotion: 'reduce' });
  const page = await context.newPage();
  try {
    await page.goto(`${route}?q=cloud`);
    const security = page.locator('.ignite-topics a').filter({ hasText: 'Security' });
    const count = archive.sessions.filter((session) => session.topics.includes('Security')).length;
    assert.equal(await security.locator('strong').innerText(), count.toLocaleString('en-US'));
    await security.click();
    assert.equal(new URL(page.url()).searchParams.get('q'), 'cloud');
    assert.equal(new URL(page.url()).searchParams.get('topic'), 'security');
    assert.equal(await page.locator('.ignite-topics a[aria-current="true"] span').innerText(), 'Security');
    await page.evaluate(() => window.scrollTo(0, 0));
    await page.locator('.ignite-topics a[aria-current="true"]').click();
    assert.equal(new URL(page.url()).searchParams.get('q'), 'cloud');
    assert.equal(new URL(page.url()).searchParams.has('topic'), false);
  } finally { await context.close(); }
});

test('titles-only view lists 100 compact rows and keeps filters across layout and search', async () => {
  const context = await browser.newContext({ javaScriptEnabled: false });
  const page = await context.newPage();
  try {
    await page.goto(`${route}?topic=security`);
    await page.getByRole('link', { name: 'Titles only' }).click();
    const security = archive.sessions.filter((session) => session.topics.includes('Security'));
    assert.equal(new URL(page.url()).searchParams.get('view'), 'list');
    assert.equal(new URL(page.url()).searchParams.get('topic'), 'security');
    assert.equal(await page.locator('.ignite-list [data-ignite-session]').count(), Math.min(security.length, 100));
    assert.equal(await page.locator('.session-grid').count(), 0);
    assert.equal(await page.locator('.ignite-list img, .ignite-list .session-excerpt').count(), 0);
    await page.locator('#session-search').fill('agent');
    await page.getByRole('button', { name: 'Find sessions' }).click();
    assert.equal(new URL(page.url()).searchParams.get('view'), 'list');
    await page.getByRole('link', { name: 'Cards' }).click();
    assert.equal(new URL(page.url()).searchParams.has('view'), false);
    assert.equal(new URL(page.url()).searchParams.get('q'), 'agent');
    assert.ok(await page.locator('.session-grid [data-ignite-session]').count() <= 24);
  } finally { await context.close(); }
});

test('shareable URLs handle unknown filters, duration boundaries, sort, and empty results', async () => {
  const page = await browser.newPage();
  try {
    await page.goto(`${route}?topic=security&type=Breakout&resource=slides&duration=medium&sort=duration`);
    const expected = archive.sessions.filter((session) => session.topics.includes('Security') && session.kind === 'Breakout' && session.slidesUrl && session.duration > 20 && session.duration <= 45).sort((a, b) => a.duration - b.duration);
    assert.ok(expected.length);
    assert.equal(await page.locator('[data-ignite-session]').count(), Math.min(expected.length, 24));
    assert.equal(await page.locator('[data-ignite-session]').first().getAttribute('data-code'), expected[0].code);
    await page.goto(`${route}?q=zzzz-no-such-session-731`);
    assert.equal(await page.locator('[data-ignite-session]').count(), 0);
    assert.equal(await page.getByRole('heading', { name: 'No matching sessions' }).count(), 1);
    await page.goto(`${route}?topic=invalid&type=invalid&resource=invalid&duration=invalid&page=NaN`);
    assert.equal(await page.locator('[data-ignite-session]').count(), 24);
    await page.goto(`${route}?q=BRK101&page=9999`);
    assert.equal(await page.locator('[data-ignite-session]').count(), 1);
    assert.match(await page.locator('[data-ignite-count]').innerText(), /Showing 1–1/);
    await page.goto(`${route}?topic=uncategorized`);
    assert.match(await page.locator('[data-ignite-count]').innerText(), new RegExp(`^${archive.sessions.filter((session) => !session.topics.length).length} of`));
    await page.goto(`${route}?level=300&audience=technical-practitioner&resource=notes`);
    const advanced = archive.sessions.filter((session) => session.level === '(300) Advanced' && session.audiences.includes('Technical Practitioner') && session.notesUrl);
    assert.ok(advanced.length);
    assert.match(await page.locator('[data-ignite-count]').innerText(), new RegExp(`^${advanced.length} of`));
    assert.equal(await page.locator('#ignite-level').isVisible(), true);
  } finally { await page.close(); }
});

test('reading pages expose real downloads, valid contents and honest missing-resource states', async () => {
  const page = await browser.newPage();
  try {
    await page.goto(`${route}/${hasNotes.slug}`);
    assert.equal(await page.locator('.conference-main h1').count(), 1);
    const watch = page.getByRole('link', { name: /Watch recording/ });
    assert.equal(await watch.getAttribute('target'), '_blank');
    assert.match(await watch.getAttribute('rel'), /\bnoopener\b/);
    assert.equal(await page.getByRole('link', { name: 'Download slides (PPTX)' }).getAttribute('href'), hasNotes.slidesUrl);
    for (const url of [hasNotes.notesUrl, hasNotes.transcriptUrl, hasNotes.gallery[0].src]) assert.equal((await fetch(`${base}${url}`)).status, 200);
    assert.ok((await page.locator('.session-contents a').evaluateAll((links) => links.map((link) => Boolean(document.getElementById(link.getAttribute('href').slice(1)))))).every(Boolean));
    assert.match(await page.locator('.session-notes').innerText(), /Summary|Takeaways/);
    await page.goto(`${route}/${catalogOnly.slug}`);
    assert.equal(await page.getByRole('link', { name: 'Watch recording' }).count(), 0);
    assert.equal(await page.getByRole('link', { name: 'Download slides (PPTX)' }).count(), 0);
    assert.match(await page.locator('.session-notes').innerText(), /did not publish a recording/);
    assert.equal((await fetch(`${route}/missing-code`)).status, 404);
    const html = await (await fetch(route)).text();
    assert.match(html, /property="og:image"[^>]*\/social\/ignite-2026\.jpg/);
  } finally { await page.close(); }
});

test('screenshots open in an accessible modal and retain a no-JavaScript fallback', async () => {
  const context = await browser.newContext({ reducedMotion: 'reduce' });
  const page = await context.newPage();
  try {
    await page.goto(`${route}/${hasNotes.slug}`);
    const link = page.locator('.session-gallery figure a').first();
    const dialog = page.getByRole('dialog', { name: 'Screenshot preview' });
    await link.click();
    assert.equal(await dialog.isVisible(), true);
    assert.equal(await dialog.locator('img').getAttribute('src'), `${base}${hasNotes.gallery[0].src}`);
    assert.equal(await dialog.locator('img').getAttribute('alt'), hasNotes.gallery[0].alt);
    assert.equal(await dialog.locator('figcaption').innerText(), hasNotes.gallery[0].alt);
    assert.equal(await page.getByRole('button', { name: 'Close' }).evaluate((element) => element === document.activeElement), true);
    await page.keyboard.press('Escape');
    assert.equal(await dialog.isVisible(), false);
    assert.equal(await link.evaluate((element) => element === document.activeElement), true);
    await link.click();
    await page.getByRole('button', { name: 'Close' }).click();
    assert.equal(await dialog.isVisible(), false);
    await page.locator('.session-gallery figure a').nth(1).click();
    assert.equal(await dialog.locator('img').getAttribute('src'), `${base}${hasNotes.gallery[1].src}`);
    await page.mouse.click(1, 1);
    assert.equal(await dialog.isVisible(), false);
    assert.equal(page.url(), `${route}/${hasNotes.slug}`);
  } finally { await context.close(); }

  const noJs = await browser.newContext({ javaScriptEnabled: false });
  const fallback = await noJs.newPage();
  try {
    await fallback.goto(`${route}/${hasNotes.slug}`);
    assert.equal(await fallback.locator('.session-gallery figure a').first().getAttribute('href'), hasNotes.gallery[0].src);
    await Promise.all([
      fallback.waitForURL(`${base}${hasNotes.gallery[0].src}`),
      fallback.locator('.session-gallery figure a').first().click(),
    ]);
  } finally { await noJs.close(); }
});

test('filter layout remains usable at desktop and mobile widths and recording links open a new tab', async () => {
  for (const width of [1440, 1024, 768, 390]) {
    const page = await browser.newPage({ viewport: { width, height: 900 } });
    try {
      await page.goto(`${route}?q=${recorded.code}`);
      const search = page.locator('.ignite-toolbar .conference-search');
      const topic = page.locator('#ignite-topic');
      const toolbar = page.locator('.ignite-toolbar');
      const bounds = await search.boundingBox();
      const topicBounds = await topic.boundingBox();
      const toolbarBounds = await toolbar.boundingBox();
      assert.ok(bounds.width > toolbarBounds.width * 0.8, `search width at ${width}px`);
      assert.ok(bounds.height < 130, `search height at ${width}px`);
      assert.ok(topicBounds.y >= bounds.y + bounds.height, `filters follow search at ${width}px`);
      assert.equal(await page.evaluate(() => document.documentElement.scrollWidth > innerWidth), false);
      const watch = page.locator('[data-ignite-session] .session-tile-links a[target="_blank"]').first();
      assert.equal(await watch.getAttribute('href'), recorded.videoUrl);
      assert.match(await watch.getAttribute('rel'), /\bnoopener\b/);
      await page.locator('.ignite-advanced summary').click();
      assert.equal(await page.locator('#ignite-level').isVisible(), true);
    } finally { await page.close(); }
  }
});

test('server-side search and pagination work without JavaScript', async () => {
  const context = await browser.newContext({ javaScriptEnabled: false });
  const page = await context.newPage();
  try {
    await page.goto(route);
    await page.locator('#session-search').fill('BRK101');
    await Promise.all([
      page.waitForURL(/q=BRK101/),
      page.getByRole('button', { name: 'Find sessions' }).click(),
    ]);
    assert.equal(await page.locator('[data-ignite-session]').count(), 1);
    assert.equal(await page.locator('[data-ignite-session]').getAttribute('data-code'), 'BRK101');
    await page.getByRole('link', { name: 'Read notes', exact: false }).click();
    assert.ok((await page.locator('.session-notes').innerText()).length > 100);
  } finally { await context.close(); }
});

test('desktop and mobile in both themes render without horizontal overflow or broken images', async () => {
  for (const [name, width, theme, suffix] of [
    ['desktop', 1440, 'light', ''],
    ['mobile', 390, 'light', ''],
    ['dark', 1440, 'dark', ''],
    ['reading-mobile', 390, 'dark', `/${hasNotes.slug}`],
  ]) {
    const context = await browser.newContext({ viewport: { width, height: 1000 }, reducedMotion: 'reduce' });
    await context.addInitScript((theme) => localStorage.setItem('theme', theme), theme);
    const page = await context.newPage();
    try {
      await page.goto(`${route}${suffix}`);
      await page.evaluate(async () => {
        await document.fonts.ready;
        await Promise.all([...document.querySelectorAll('.conference-main img')].map((image) => { image.loading = 'eager'; return image.decode(); }));
      });
      await page.addStyleTag({ content: 'astro-dev-toolbar { display: none !important; }' });
      assert.equal(await page.evaluate(() => document.documentElement.scrollWidth > innerWidth), false, name);
      if (process.env.IGNITE_SHOTS) await page.screenshot({ path: `${process.env.IGNITE_SHOTS}\\ignite-${name}.png`, fullPage: true });
    } finally { await context.close(); }
  }
});
