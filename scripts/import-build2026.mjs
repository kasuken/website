import { readFile, readdir, mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';
import { marked } from 'marked';

const source = process.argv[2];
if (!source) throw new Error('Usage: npm run import-build2026 -- <archive-folder>');
const project = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const readText = async (file) => (await readFile(file, 'utf8')).replace(/^\uFEFF/, '').replace(/\r\n/g, '\n');
const plain = (value) => value.replace(/<[^>]*>/g, ' ').replace(/[*`]/g, '').replace(/\s+/g, ' ').trim();
const body = (value) => value.replace(/^---\n[\s\S]*?\n---\n/, '').trim().replace(/^# .*?\n/, '').trim();
const publicUrl = (value) => /^https:\/\/medius\.microsoft\.com\//i.test(value) ? value : null;

function parseCsv(input) {
  const rows = [];
  let row = [], cell = '', quoted = false;
  for (let i = 0; i < input.length; i++) {
    const char = input[i];
    if (char === '"') {
      if (quoted && input[i + 1] === '"') { cell += '"'; i++; }
      else quoted = !quoted;
    } else if (!quoted && (char === ',' || char === '\n')) {
      row.push(cell); cell = '';
      if (char === '\n') { rows.push(row); row = []; }
    } else cell += char;
  }
  if (quoted) throw new Error('Unterminated CSV field');
  if (cell || row.length) rows.push([...row, cell]);
  const headings = rows.shift();
  return rows.filter((entry) => entry.some(Boolean)).map((entry) => {
    if (entry.length !== headings.length) throw new Error('Invalid CSV column count');
    return Object.fromEntries(headings.map((heading, index) => [heading, entry[index]]));
  });
}

const folders = new Map();
for (const category of await readdir(path.join(source, 'Sessions'), { withFileTypes: true })) {
  if (!category.isDirectory()) continue;
  const categoryPath = path.join(source, 'Sessions', category.name);
  for (const folder of await readdir(categoryPath, { withFileTypes: true })) {
    if (!folder.isDirectory()) continue;
    const code = folder.name.split(' - ')[0];
    if (folders.has(code)) throw new Error(`Duplicate session folder: ${code}`);
    folders.set(code, path.join(categoryPath, folder.name));
  }
}

const rows = parseCsv(await readText(path.join(source, 'sessions.csv')));
const codes = new Set();
const sessions = [];
const publicRoot = path.join(project, 'public', 'build2026', 'archive');
sharp.concurrency(1);

for (const row of rows) {
  const code = row.SessionCode;
  if (!/^[a-z0-9-]+$/i.test(code) || codes.has(code)) throw new Error(`Invalid or duplicate session code: ${code}`);
  codes.add(code);
  const slug = code.toLowerCase();
  const folder = folders.get(code);
  const files = folder ? await readdir(folder, { withFileTypes: true }) : [];
  const summaryFile = files.find((file) => file.isFile() && file.name.endsWith('.summary.md'));
  const transcriptFile = files.find((file) => file.isFile() && file.name.endsWith('.md') && !file.name.endsWith('.summary.md'));
  const original = transcriptFile ? await readText(path.join(folder, transcriptFile.name)) : '';
  let summary = summaryFile ? body(await readText(path.join(folder, summaryFile.name))) : '';
  summary = summary.replace(/!?\[([^\]]*)\]\((?:file:\/\/[^)]+|[A-Za-z]:[\\\/][^)]+)\)/g, '$1 (local reference not published)');
  if (/file:\/\/|[A-Za-z]:\\/.test(summary)) throw new Error(`Unresolved local path in ${code}`);
  const description = plain(original.match(/## Description\s*\n([\s\S]*?)(?=\n## |$)/)?.[1] ?? '');
  const transcript = original.match(/## Transcript\s*\n([\s\S]*)/)?.[1]?.trim() ?? '';
  const tokens = marked.lexer(summary);
  const intro = tokens.find((token) => token.type === 'paragraph');
  const excerpt = plain(intro?.text || description);
  const takeaway = tokens.findIndex((token) => token.type === 'heading' && /key takeaways/i.test(token.text));
  const highlights = takeaway >= 0 && tokens[takeaway + 1]?.type === 'list' ? tokens[takeaway + 1].items.map((item) => plain(item.text)) : [];
  const assetUrl = `/build2026/archive/${slug}`;
  const assetDir = path.join(publicRoot, slug);
  if (summary || transcript) await mkdir(assetDir, { recursive: true });
  if (summary) await writeFile(path.join(assetDir, 'summary.md'), `${summary}\n`);
  if (transcript) await writeFile(path.join(assetDir, 'transcript.txt'), `${transcript}\n`);

  const frameDir = folder && files.some((file) => file.isDirectory() && file.name === 'frames') ? path.join(folder, 'frames') : null;
  const frames = frameDir ? (await readdir(frameDir)).filter((file) => /\.(jpe?g|png)$/i.test(file)).sort() : [];
  const gallery = [];
  if (frames.length) await mkdir(path.join(assetDir, 'screenshots'), { recursive: true });
  for (const [index, frame] of frames.entries()) {
    const filename = `${String(index + 1).padStart(3, '0')}.webp`;
    const image = await sharp(path.join(frameDir, frame)).resize({ width: 1280, withoutEnlargement: true }).webp({ quality: 72, effort: 1 }).toFile(path.join(assetDir, 'screenshots', filename));
    const caption = frame.replace(/\.[^.]+$/, '').split(' - ').slice(1).join(' - ') || `${code} screenshot ${index + 1}`;
    gallery.push({ src: `${assetUrl}/screenshots/${filename}`, alt: caption, width: image.width, height: image.height });
  }
  const cover = files.find((file) => file.isFile() && /\.(jpe?g|png)$/i.test(file.name));
  let thumbnail = gallery[0] ?? null;
  if (cover) {
    await mkdir(assetDir, { recursive: true });
    const image = await sharp(path.join(folder, cover.name)).resize({ width: 960, withoutEnlargement: true }).webp({ quality: 72, effort: 1 }).toFile(path.join(assetDir, 'cover.webp'));
    thumbnail = { src: `${assetUrl}/cover.webp`, alt: '', width: image.width, height: image.height };
  }
  sessions.push({
    code, slug, title: row.Title, speakers: row.Speakers, kind: row.SessionType,
    topics: row.Topic.split(',').map((topic) => topic.trim()).filter(Boolean),
    duration: Number(row.DurationMinutes) > 0 ? Number(row.DurationMinutes) : null,
    description, excerpt: excerpt.length > 260 ? `${excerpt.slice(0, 257).replace(/\s+\S*$/, '')}...` : excerpt,
    summary, highlights, gallery, thumbnail,
    videoUrl: publicUrl(row.OnDemandUrl),
    notesUrl: summary ? `${assetUrl}/summary.md` : null,
    transcriptUrl: transcript ? `${assetUrl}/transcript.txt` : null,
    readingMinutes: summary ? Math.max(1, Math.ceil(plain(summary).split(/\s+/).length / 220)) : null,
  });
  if (sessions.length % 50 === 0) console.log(`Imported ${sessions.length}/${rows.length} sessions`);
}
for (const code of folders.keys()) if (!codes.has(code)) throw new Error(`Session folder has no catalog entry: ${code}`);
sessions.sort((a, b) => Number(b.kind === 'Keynote') - Number(a.kind === 'Keynote') || a.code.localeCompare(b.code, 'en', { numeric: true }));
const topics = [...new Set(sessions.flatMap((session) => session.topics))].sort();
const output = path.join(project, 'src', 'data', 'build2026');
await mkdir(output, { recursive: true });
await writeFile(path.join(output, 'index.json'), `${JSON.stringify({ importedOn: new Date().toISOString().slice(0, 10), topics, sessions })}\n`);
console.log(`Imported ${sessions.length} sessions, ${sessions.filter((session) => session.summary).length} summaries, ${sessions.reduce((sum, session) => sum + session.gallery.length, 0)} screenshots.`);
