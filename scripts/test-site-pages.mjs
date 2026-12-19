import assert from 'node:assert/strict';
import { after, before, test } from 'node:test';
import { chromium } from 'playwright';

const baseURL = process.env.SITE_URL ?? 'http://127.0.0.1:4321';
let browser;
before(async () => { browser = await chromium.launch({ args: ['--mute-audio'] }); });
after(async () => { await browser?.close(); });

async function openPage(t, options = {}) {
  const page = await browser.newPage({ baseURL, serviceWorkers: 'block', reducedMotion: 'reduce', ...options });
  t.after(() => page.close());
  page.setDefaultTimeout(15000);
  await page.addInitScript(() => localStorage.setItem('analytics-consent', 'denied'));
  await page.route('**/*', (route) => {
    const request = route.request();
    return request.method() === 'GET' && new URL(request.url()).origin === new URL(baseURL).origin
      ? route.continue() : route.abort();
  });
  return page;
}

test('search loads articles on demand and supports keyboard navigation alongside local filters', async (t) => {
  const page = await openPage(t);
  let queries = 0;
  page.on('request', (request) => { if (request.url().endsWith('/search.json')) queries++; });
  await page.goto('/events/dotnetconf2026');
  await page.locator('#session-search').fill('no-session-matches-this');
  await page.locator('[data-session]:visible').first().waitFor({ state: 'hidden' });
  await page.keyboard.press('Control+k');
  const search = page.locator('[data-command-input]');
  const dialog = page.locator('[data-command-palette]');
  await dialog.getByText(/Type to search/).waitFor();
  assert.equal(queries, 0);
  await search.fill('no-page-matches-this');
  await dialog.getByText(/No matches/).waitFor();
  for (const [query, href] of [
    ['invite me', '/invite'], ['learnstack', '/products/learnstack'],
    ['copilot model chooser', '/resources/copilot-model-chooser'],
  ]) {
    await search.fill(query);
    assert.ok(await dialog.locator(`a[href="${href}"]`).isVisible());
  }
  await search.press('Escape');
  await dialog.waitFor({ state: 'hidden' });
  assert.equal(await page.locator('#session-search').inputValue(), 'no-session-matches-this');
  await page.locator('.site-search-trigger').click();
  await search.fill('generate random numbers');
  const result = dialog.locator('[data-article-results] a').first();
  const href = await result.getAttribute('href');
  assert.match(href, /^\/blog\/generate-random-numbers-/);
  await search.press('ArrowDown');
  assert.ok(await result.evaluate((el) => el === document.activeElement));
  await page.keyboard.press('Enter');
  await page.waitForURL(new URL(href, baseURL).href);
  assert.equal(queries, 1);
  assert.ok(await page.locator('article aside').getByText('Archived tutorial.').isVisible());
});

test('mobile search keeps page results available when article loading fails and retries on reopen', async (t) => {
  const page = await openPage(t, { viewport: { width: 320, height: 700 }, hasTouch: true });
  await page.route('**/search.json', (route) => route.fulfill({ status: 503 }), { times: 1 });
  await page.goto('/colophon');
  const menu = page.locator('[data-menu-open]');
  await menu.tap();
  await page.locator('.menu-search-trigger').tap();
  const search = page.locator('[data-command-input]');
  await search.fill('press kit');
  await page.locator('[data-command-status]').getByText(/unavailable/).waitFor();
  assert.ok(await page.locator('[data-command-palette] a[href="/press-kit"]').isVisible());
  await search.press('Escape');
  await page.locator('[data-menu-open]:focus').waitFor();
  await page.keyboard.press('Control+k');
  await search.fill('generate random numbers');
  await page.locator('[data-article-results] a').first().waitFor();
  await search.press('Enter');
  await page.waitForURL('**/blog/generate-random-numbers-*/');
});

test('a homepage promotion opens the right product and its additional screenshots work by keyboard', async (t) => {
  const page = await openPage(t, { viewport: { width: 390, height: 844 } });
  await page.goto('/');
  await page.locator('main a[href="/products#learnstack"]').click();
  await page.waitForURL('**/products#learnstack');
  await page.evaluate(() => document.fonts.ready);
  const product = page.locator('main section:target');
  const top = await product.evaluate((el) => el.getBoundingClientRect().top);
  assert.ok(top >= await page.locator('.site-header').evaluate((el) => el.getBoundingClientRect().bottom));
  assert.ok(top < page.viewportSize().height);
  const extra = product.locator('details .product-shot').first();
  assert.ok(await extra.isHidden());
  await product.locator('summary').press('Enter');
  await extra.press('Enter');
  const preview = page.getByRole('dialog', { name: 'Screenshot preview' });
  assert.equal(await preview.locator('img').getAttribute('src'), await extra.locator('img').getAttribute('src'));
  await page.keyboard.press('Escape');
  assert.ok(await preview.isHidden());
});

test('resume page presents the career history and prints cleanly', async (t) => {
  const page = await openPage(t, { viewport: { width: 390, height: 844 } });
  await page.addInitScript(() => { window.print = () => { window.__resumePrintCalled = true; }; });
  await page.goto('/resume');

  assert.ok(await page.getByRole('heading', { name: 'Resume', exact: true }).isVisible());
  for (const heading of ['Experience', 'Selected work', 'Expertise', 'Current role']) {
    assert.ok(await page.getByRole('heading', { name: heading, exact: true }).isVisible());
  }
  for (const label of ['Writing & teaching', 'Languages']) {
    assert.ok(await page.getByText(label, { exact: true }).isVisible());
  }
  for (const role of ['GitHub Tech Lead', 'Cofounder & CTO', 'SoftwareONE AG', 'Experts Inside', 'Porini Insight Srl']) {
    assert.ok((await page.locator('main').textContent()).includes(role));
  }

  assert.ok(await page.locator('main a[href="/contact"]').count());
  assert.ok(await page.locator('main a[href^="https://www.linkedin.com/in/"]').count());
  assert.equal(await page.locator('main a[href^="mailto:"], main a[href^="tel:"]').count(), 0);
  assert.ok(await page.locator('main').evaluate((main) => main.scrollWidth <= innerWidth));

  await page.getByRole('button', { name: 'Print or save as PDF' }).click();
  assert.equal(await page.evaluate(() => window.__resumePrintCalled), true);
  await page.emulateMedia({ media: 'print' });
  assert.equal(await page.locator('.site-header').evaluate((el) => getComputedStyle(el).display), 'none');

  await page.goto('/about');
  assert.ok(await page.getByRole('link', { name: 'Resume', exact: true }).first().isVisible());
});

test('now page presents its dated focus notes and is discoverable from About', async (t) => {
  const page = await openPage(t, { viewport: { width: 390, height: 844 } });
  await page.goto('/now');

  assert.ok(await page.getByRole('heading', { name: 'Now', exact: true }).isVisible());
  assert.equal(await page.locator('main time[datetime="2026-12-19"]').textContent(), '19 December 2026');
  for (const [heading, id] of [
    ['Developing SaaS products', 'products'],
    ['Learning and teaching AI tools', 'ai-tools'],
    ['Revisiting security', 'security'],
  ]) {
    assert.ok(await page.getByRole('heading', { name: heading, exact: true }).isVisible());
    assert.ok(await page.locator(`nav[aria-labelledby="now-index-heading"] a[href="#${id}"]`).isVisible());
  }
  assert.ok((await page.locator('main').textContent()).includes('a possible future move toward ethical hacking'));
  assert.ok(await page.locator('main a[href="/products"]').isVisible());
  assert.ok(await page.locator('main a[href="/resources"]').isVisible());
  assert.ok(await page.locator('main a[href="/ai"]').isVisible());
  assert.ok(await page.locator('main').evaluate((main) => main.scrollWidth <= innerWidth));
  assert.ok(await page.locator('.subnav-links a[href="/now"][aria-current="page"]').isVisible());

  await page.goto('/about');
  assert.ok(await page.locator('.subnav-links a[href="/now"]').isVisible());
  assert.ok(await page.locator('main a[href="/now"]').isVisible());
});

test('hobbies page presents four interests and keeps professional photos in their own surfaces', async (t) => {
  const page = await openPage(t, { viewport: { width: 390, height: 844 } });
  await page.goto('/hobbies');

  assert.ok(await page.getByRole('heading', { name: 'Beyond the code', exact: true }).isVisible());
  for (const heading of ['Playing guitar', 'Triathlon', 'Writing', 'Films and series']) {
    assert.ok(await page.getByRole('heading', { name: heading, exact: true }).isVisible());
  }
  assert.ok(await page.getByText(/I’m an IRONMAN finisher/).isVisible());
  assert.ok(await page.getByText(/Un giorno in più.*contemporary novel/).isVisible());
  assert.ok(await page.getByText(/Christopher Nolan.*Denis Villeneuve.*Dune/).isVisible());
  await page.getByRole('link', { name: 'Films and series' }).click();
  const prints = page.getByRole('group', { name: 'Film fan art' });
  assert.deepEqual(await prints.locator('figcaption').allTextContents(), ['Dune', 'Interstellar', 'Inception']);
  assert.equal(await prints.getByRole('img').count(), 3);
  await page.waitForFunction(() => [...document.querySelectorAll('#films img')].every(img => img.naturalWidth > 0));
  const triathlonPhotos = page.locator('main img[src^="/img/hobbies/ironman-"]');
  assert.equal(await triathlonPhotos.count(), 2);
  for (const image of await triathlonPhotos.all()) {
    assert.ok((await image.getAttribute('alt'))?.length > 0);
    await image.scrollIntoViewIfNeeded();
    await image.evaluate((img) => img.decode());
    assert.ok(await image.evaluate((img) => img.naturalWidth > 0));
  }
  assert.equal(await page.locator('main a[href="https://www.instagram.com/kasuken/p/BVZX-XnjwHJ/"]').count(), 1);
  assert.equal(await page.locator('main a[href="https://www.instagram.com/kasuken/p/BWVvfh-DTn-/"]').count(), 1);
  const guitarPhotos = page.locator('main img[src^="/img/hobbies/guitar-"]');
  assert.equal(await guitarPhotos.count(), 4);
  for (const image of await guitarPhotos.all()) {
    assert.ok((await image.getAttribute('alt'))?.length > 0);
    await image.scrollIntoViewIfNeeded();
    await image.evaluate((img) => img.decode());
    assert.ok(await image.evaluate((img) => img.naturalWidth > 0));
  }
  assert.ok(await page.locator('main').evaluate((main) => main.scrollWidth <= innerWidth));
  assert.equal(await page.locator('main img[src*="nova-2023-star"], main img[src*="experts-live-"]').count(), 0);

  await page.goto('/about');
  const novaPhoto = page.locator('main img[src="/img/press-kit/nova-2023-star.webp"]');
  assert.equal(await novaPhoto.count(), 1);
  assert.ok((await novaPhoto.getAttribute('alt'))?.length > 0);
  await novaPhoto.scrollIntoViewIfNeeded();
  await novaPhoto.evaluate((img) => img.decode());
  assert.ok(await page.locator('.subnav-links a[href="/hobbies"]').isVisible());

  await page.goto('/photos');
  for (const id of [
    'experts-live-gitflow-session',
    'experts-live-functions-session',
    'experts-live-career-panel',
    'nova-2023-star',
  ]) {
    const image = page.locator(`main img[src="/img/press-kit/${id}.webp"]`);
    assert.equal(await image.count(), 1);
    assert.ok((await image.getAttribute('alt'))?.length > 0);
    await image.scrollIntoViewIfNeeded();
    await image.evaluate((img) => img.decode());
    assert.ok(await image.evaluate((img) => img.naturalWidth > 0));
  }
});

test('launch-ready product statuses and audited product details are accurate', async (t) => {
  const page = await openPage(t);
  await page.goto('/products');

  for (const slug of ['needly', 'daypulse']) {
    const product = page.locator(`main section[data-product="${slug}"]`);
    assert.ok(await product.getByText('Live', { exact: true }).isVisible());
    assert.ok(await product.locator('.product-shot img').count());
    assert.ok(await product.locator('a[target="_blank"]').count());
  }

  const moneyBrain = page.locator('main section[data-product="moneybrain"]');
  assert.ok(await moneyBrain.getByText('Coming soon', { exact: true }).isVisible());
  assert.ok(await moneyBrain.locator('.product-shot img').count());
  assert.ok((await moneyBrain.textContent()).includes('SQL Server'));
  assert.ok(!(await moneyBrain.textContent()).includes('PostgreSQL'));

  const learnStack = page.locator('main section[data-product="learnstack"]');
  assert.ok((await learnStack.textContent()).includes('Available in six languages'));

  const lapfolio = page.locator('main section[data-product="lapfolio"]');
  assert.ok(await lapfolio.getByText('In development', { exact: true }).isVisible());
  assert.equal(await lapfolio.locator('a[target="_blank"]').count(), 0);
  await lapfolio.locator('summary').press('Enter');
  const shots = lapfolio.locator('.product-shot img');
  assert.ok(await shots.count() > 1);
  for (const shot of await shots.all()) {
    await shot.scrollIntoViewIfNeeded();
    await shot.evaluate((img) => img.decode());
    assert.ok(await shot.evaluate((img) =>
      img.naturalWidth === Number(img.getAttribute('width')) && img.naturalHeight === Number(img.getAttribute('height'))));
  }
});

test('card and article tags lead to shareable topic views without JavaScript', async (t) => {
  const page = await openPage(t, { javaScriptEnabled: false });
  await page.goto('/blog');
  const posts = page.locator('main section ul a[href^="/blog/"]');
  const count = await posts.count();
  assert.ok(count > 0);
  assert.equal(await page.locator('main a[href*="devto-stats"]').count(), 0);
  const tag = page.locator('main section a[href^="/blog?tag="]').first();
  const href = await tag.getAttribute('href');
  await tag.click();
  await page.waitForURL(new URL(href, baseURL).href);
  assert.ok(await posts.count() > 0 && await posts.count() < count);
  const article = await posts.first().getAttribute('href');
  await posts.first().click();
  await page.waitForURL(new URL(article, baseURL).href);
  await page.locator(`article header a[href="${href}"]`).click();
  await page.waitForURL(new URL(href, baseURL).href);
  await page.getByRole('link', { name: 'All posts', exact: true }).click();
  await page.waitForURL('**/blog');
  assert.equal(await posts.count(), count);
});

test('feed readers receive XML, while browser visitors can read and subscribe', async (t) => {
  const page = await openPage(t);
  const response = await page.request.get('/rss.xml');
  assert.match(response.headers()['content-type'], /xml/);
  const xml = await response.text();
  const posts = await (await page.request.get('/search.json')).json();
  const items = await page.evaluate((text) => {
    const feed = new DOMParser().parseFromString(text, 'application/xml');
    if (feed.querySelector('parsererror')) throw new Error('Invalid RSS');
    return Array.from(feed.querySelectorAll('rss channel item'), (item) => ({
      path: new URL(item.querySelector('link').textContent).pathname,
      date: Date.parse(item.querySelector('pubDate').textContent),
    }));
  }, xml);
  assert.ok(items.length > 0);
  assert.deepEqual(items.map((item) => item.path), posts.map((post) => post.href));
  assert.ok(items.every(({ date }, i) => !i || date <= items[i - 1].date));
  assert.doesNotMatch(xml, /\/blog\/(?:devto-stats|dev-to-placeholder|dev-to-missing-key)\//);
  await page.goto('/rss.xml');
  assert.ok(await page.getByRole('heading', { name: 'Subscribe by RSS' }).isVisible());
  assert.equal(await page.locator('main .rows a').first().getAttribute('href'), posts[0].href);
  const raw = await page.goto('/rss.xml?raw=1');
  assert.match(raw.headers()['content-type'], /xml/);
});

test('short links ignore caller-supplied destinations and unknown routes retain 404 status', async (t) => {
  const page = await openPage(t);
  const response = await page.request.get('/go/talks?url=https://example.org', { maxRedirects: 0 });
  assert.equal(response.status(), 302);
  assert.equal(new URL(response.headers().location, baseURL).href, new URL('/speaking#talks', baseURL).href);
  for (const path of ['/go/missing-alias', '/not-a-real-page', '/blog/devto-stats/']) {
    const missing = await page.goto(path);
    assert.equal(missing.status(), 404);
    assert.match(await page.title(), path.startsWith('/blog/') ? /Post not found/ : /404: Page not found/);
  }
});

test('guestbook validates, retries a rejected note, and never publishes a submission directly', async (t) => {
  const page = await openPage(t);
  const submissions = [];
  await page.goto('/guestbook');
  const form = page.locator('#guestbook-form');
  const action = await form.getAttribute('action');
  await page.route(action, async (route) => {
    submissions.push(route.request().postDataBuffer().toString());
    await route.fulfill({
      status: submissions.length === 1 ? 422 : 200,
      headers: { 'Access-Control-Allow-Origin': '*' },
      json: { ok: submissions.length > 1 },
    });
  });
  const submit = form.getByRole('button', { name: 'Submit for review' });
  await submit.click();
  assert.equal(submissions.length, 0);
  const note = form.getByLabel('Public note');
  const message = 'Unpublished guestbook test note';
  await form.getByLabel('Public nickname').fill('Example');
  await note.fill(message);
  await submit.click();
  await form.getByText(/try again/).waitFor();
  assert.equal(await note.inputValue(), message);
  await submit.click();
  await form.getByText(/awaiting review/).waitFor();
  assert.equal(await note.inputValue(), '');
  assert.equal(submissions.length, 2);
  assert.ok(submissions.every((data) => data.includes(message) && data.includes('_gotcha') && !data.includes('name="email"')));
  await page.reload();
  assert.equal(await page.getByText(message).count(), 0);
});

test('the hunt supports a retry, completion and restart on touch without scripts', async (t) => {
  const page = await openPage(t, { javaScriptEnabled: false, hasTouch: true, viewport: { width: 320, height: 640 } });
  await page.goto('/hunt');
  await page.getByRole('button', { name: 'IBM Plex Sans' }).tap();
  await page.getByText(/Not quite/).waitFor();
  for (const [i, answer] of ['Outfit', 'Needly', 'Zurich'].entries()) {
    await page.getByRole('button', { name: answer, exact: true }).tap();
    await page.waitForURL(`**/hunt?step=${i + 1}`);
  }
  assert.ok(await page.getByRole('heading', { name: 'You found all three!' }).isVisible());
  await page.getByRole('link', { name: 'play again' }).tap();
  await page.getByRole('heading', { name: 'Clue 1 of 3' }).waitFor();
});

test('sound and cursor opt-ins persist, remain reversible and respect pointer preferences', async (t) => {
  const page = await openPage(t, { reducedMotion: 'no-preference' });
  await page.addInitScript(() => {
    window.tones = 0;
    const start = OscillatorNode.prototype.start;
    OscillatorNode.prototype.start = function (...args) {
      window.tones++;
      return start.apply(this, args);
    };
  });
  await page.goto('/history');
  const sound = page.getByLabel('Sound effects');
  const cursor = page.getByLabel('Accent cursor');
  const theme = page.locator('.desktop-theme button');
  assert.ok(!await sound.isChecked() && !await cursor.isChecked());
  await theme.click();
  assert.equal(await page.evaluate(() => window.tones), 0);
  await sound.press('Space');
  await page.waitForFunction(() => window.tones === 1);
  await cursor.check();
  await page.goto('/guestbook');
  assert.ok(await sound.isChecked() && await cursor.isChecked());
  assert.equal(await page.evaluate(() => window.tones), 0);
  await theme.click();
  await page.waitForFunction(() => window.tones === 1);
  await sound.press('Space');
  await theme.click();
  assert.equal(await page.evaluate(() => window.tones), 1);
  const pointer = (selector) => page.locator(selector).first().evaluate((el) => getComputedStyle(el).cursor);
  assert.match(await pointer('body'), /accent-cursor/);
  for (const selector of ['main p', 'main a', '#note', '#nickname', 'button']) {
    assert.doesNotMatch(await pointer(selector), /accent-cursor/);
  }
  await page.emulateMedia({ forcedColors: 'active' });
  assert.doesNotMatch(await pointer('body'), /accent-cursor/);
  await page.emulateMedia({ forcedColors: 'none', reducedMotion: 'reduce' });
  assert.doesNotMatch(await pointer('body'), /accent-cursor/);
  await page.reload();
  assert.ok(!await sound.isChecked());
});
