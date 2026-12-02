import { readFile, readdir, mkdir, writeFile, copyFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { marked } from 'marked';
import sharp from 'sharp';

const project = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const source = process.argv[2];
if (!source) throw new Error('Usage: npm run import-dotnetconf -- <archive-folder>');

const readText = async (file) => (await readFile(file, 'utf8')).replace(/^\uFEFF/, '').replace(/\r\n/g, '\n');
const plainText = (text) => text.replace(/<br\s*\/?>/gi, ' ').replace(/<[^>]+>/g, '').replace(/[*`]/g, '').trim();
const catalog = marked.lexer(await readText(path.join(source, 'README.md'))).find((token) => token.type === 'table');
if (!catalog || catalog.type !== 'table') throw new Error('Session catalog table is missing.');

// Topics are editorial groupings of the supplied sessions, not inferred levels or dates.
const topicGroups = [
  { id: 'language', label: 'C# & runtime', color: '#6851c8', sessions: [1, 3, 5, 14, 16, 27, 29, 31, 35, 36] },
  { id: 'web', label: 'Web & Blazor', color: '#087b83', sessions: [4, 23, 26] },
  { id: 'ai', label: 'AI & agents', color: '#a33676', sessions: [7, 13, 19, 24, 25, 26, 28, 33, 37, 38, 39, 40, 41, 42, 43] },
  { id: 'cloud', label: 'Aspire & cloud', color: '#2769b0', sessions: [1, 11, 15, 30, 41, 43] },
  { id: 'desktop', label: 'Desktop & mobile', color: '#aa5515', sessions: [6, 8, 18, 25, 27, 28, 29, 36, 40] },
  { id: 'tools', label: 'Developer tools', color: '#486647', sessions: [2, 9, 10, 13, 19, 20, 21, 22, 31, 34, 38, 39, 42] },
  { id: 'data', label: 'Data & libraries', color: '#397357', sessions: [14, 32, 35] },
  { id: 'security', label: 'Security', color: '#b23846', sessions: [12, 17, 34, 38] },
];
const folders = (await readdir(path.join(source, 'sessions'), { withFileTypes: true }))
  .filter((entry) => entry.isDirectory()).map((entry) => entry.name).sort();
const sessions = [];
const contentDir = path.join(project, 'src', 'data', 'dotnetconf2026');
await mkdir(contentDir, { recursive: true });

for (const folder of folders) {
  if (!/^\d{2}-[a-z0-9-]+$/.test(folder)) throw new Error(`Invalid session folder: ${folder}`);
  const number = Number(folder.slice(0, 2));
  const row = catalog.rows.find((cells) => Number(plainText(cells[0].text)) === number);
  if (!row || row.length !== 5) throw new Error(`Missing catalog entry for ${folder}`);
  const base = path.join(source, 'sessions', folder);
  const metadata = JSON.parse(await readText(path.join(base, 'metadata', 'video_info.json')));
  if (typeof metadata.title !== 'string' || !/^[\w-]{11}$/.test(metadata.id) || !Number.isFinite(metadata.duration) || metadata.duration <= 0) {
    throw new Error(`Invalid video metadata for ${folder}`);
  }
  let markdown = await readText(path.join(base, 'summary.md'));
  const screenshots = (await readdir(path.join(base, 'screenshots'))).filter((name) => /\.(jpg|png|jpeg)$/i.test(name)).sort();
  const missingScreenshots = [];
  const publicBase = `/dotnetconf2026/archive/${folder}`;
  const assetDir = path.join(project, 'public', 'dotnetconf2026', 'archive', folder);
  await mkdir(path.join(assetDir, 'screenshots'), { recursive: true });
  const gallery = [];
  for (const filename of screenshots) {
    const webp = filename.replace(/\.[^.]+$/, '.webp');
    const url = `${publicBase}/screenshots/${webp}`;
    const image = sharp(path.join(base, 'screenshots', filename));
    const info = await image.metadata();
    await image.resize({ width: 1280, withoutEnlargement: true }).webp({ quality: 82 }).toFile(path.join(assetDir, 'screenshots', webp));
    const caption = [...markdown.matchAll(/!?\[([^\]]+)\]\(([^)]+)\)/g)]
      .find((match) => match[2].endsWith(`/${filename}`))?.[1];
    gallery.push({
      src: url,
      alt: caption && !/\.(jpg|png|jpeg)$/i.test(caption) ? plainText(caption) : plainText(filename.replace(/^\d+[-_]/, '').replace(/[-_]/g, ' ').replace(/\.[^.]+$/, '')),
      width: Math.min(info.width, 1280),
      height: Math.round(info.height * Math.min(info.width, 1280) / info.width),
    });
  }
  markdown = markdown.replace(/(!?)\[([^\]]+)\]\((file:\/\/\/[^)]+)\)/g, (match, image, caption, url) => {
    const filename = decodeURIComponent(url).split(`/sessions/${folder}/screenshots/`)[1];
    if (filename && !screenshots.includes(filename)) {
      missingScreenshots.push(filename);
      return `*Screenshot not supplied: ${caption}*`;
    }
    return match;
  });
  if (missingScreenshots.length) console.warn(`${folder}: ${new Set(missingScreenshots).size} referenced screenshots were not supplied; marked unavailable in the notes.`);
  markdown = markdown.replace(/file:\/\/\/[^\s)]+/g, (url) => {
    if (url.endsWith('/dotnetconf2026/README.md')) return '/events/dotnetconf2026';
    const relative = decodeURIComponent(url).split(`/sessions/${folder}/`)[1];
    if (!relative) throw new Error(`Unexpected local link in ${folder}: ${url}`);
    if (relative.startsWith('screenshots/')) {
      const filename = relative.slice('screenshots/'.length);
      if (!filename) return '#screenshots';
      if (!screenshots.includes(filename)) throw new Error(`Missing screenshot: ${folder}/${filename}`);
      return `${publicBase}/screenshots/${filename.replace(/\.[^.]+$/, '.webp')}`;
    }
    if (relative === 'transcript.txt' || relative === 'summary.md') return `${publicBase}/${relative}`;
    throw new Error(`Unsupported archive link in ${folder}: ${relative}`);
  });
  const firstSection = markdown.search(/^## /m);
  if (firstSection === -1) throw new Error(`Missing summary sections for ${folder}`);
  markdown = markdown.slice(firstSection).replace(/^(#{2,6})\s+[\p{Extended_Pictographic}\uFE0F\u200D]+\s*/gmu, '$1 ');
  const tokens = marked.lexer(markdown);
  const intro = tokens.find((token) => token.type === 'paragraph');
  const excerpt = intro?.type === 'paragraph' ? plainText(intro.text) : plainText(row[3].text);
  const highlights = row[3].text.split(/<br\s*\/?>/i).map((text) => plainText(text).replace(/^•\s*/, ''));
  const transcript = await readText(path.join(base, 'transcript.txt'));
  if (!transcript.trim()) throw new Error(`Empty transcript for ${folder}`);
  await writeFile(path.join(contentDir, `${folder}.md`), markdown);
  await writeFile(path.join(assetDir, 'summary.md'), markdown);
  await copyFile(path.join(base, 'transcript.txt'), path.join(assetDir, 'transcript.txt'));
  sessions.push({
    slug: folder,
    number,
    title: metadata.title,
    speakers: plainText(row[2].text),
    videoUrl: `https://www.youtube.com/watch?v=${metadata.id}`,
    duration: metadata.duration,
    durationLabel: `${Math.floor(metadata.duration / 60)}:${String(metadata.duration % 60).padStart(2, '0')}`,
    readingMinutes: Math.max(1, Math.ceil(plainText(markdown).split(/\s+/).length / 220)),
    excerpt: excerpt.length > 260 ? `${excerpt.slice(0, 257).replace(/\s+\S*$/, '')}...` : excerpt,
    highlights,
    topics: topicGroups.filter((topic) => topic.sessions.includes(number)).map((topic) => topic.id),
    kind: number <= 2 ? 'Keynote' : 'Session',
    thumbnail: gallery[0] ?? null,
    gallery,
    searchText: plainText(markdown),
    transcriptUrl: `${publicBase}/transcript.txt`,
    notesUrl: `${publicBase}/summary.md`,
  });
}
if (sessions.length !== catalog.rows.length) throw new Error('Session folder count does not match the catalog.');
await writeFile(path.join(contentDir, 'index.json'), `${JSON.stringify({
  importedOn: new Date().toISOString().slice(0, 10),
  topics: topicGroups.map(({ sessions: numbers, ...topic }) => topic),
  sessions,
}, null, 2)}\n`);
console.log(`Imported ${sessions.length} sessions and ${sessions.reduce((count, session) => count + session.gallery.length, 0)} optimized screenshots.`);
