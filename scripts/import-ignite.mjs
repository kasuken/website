import { readFile, readdir, mkdir, writeFile, stat } from 'node:fs/promises';
import { execFileSync } from 'node:child_process';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';
import { marked } from 'marked';

const project = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const source = process.argv[2];
if (!source) throw new Error('Usage: npm run import-ignite -- <archive-folder> [metadata.json]');
const text = async (file) => (await readFile(file, 'utf8')).replace(/^\uFEFF/, '').replace(/\r\n/g, '\n');
const plain = (value) => value.replace(/<[^>]*>/g, ' ').replace(/[*`]/g, '').replace(/\s+/g, ' ').trim();
const body = (value) => value.replace(/^---\n[\s\S]*?\n---\n/, '').trim().replace(/^# .*?\n/, '').trim();
const url = (value) => typeof value === 'string' && /^https:\/\//i.test(value) ? value : null;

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
  return rows.filter((row) => row.some(Boolean)).map((row) => {
    if (row.length !== headings.length) throw new Error('Invalid CSV column count');
    return Object.fromEntries(headings.map((key, i) => [key, row[i]]));
  });
}

const cache = process.argv[3] ? JSON.parse(await text(process.argv[3])) : JSON.parse(execFileSync('pwsh', [
  '-NoProfile', '-Command',
  `$c=Import-Clixml -LiteralPath '${path.join(source, 'Get-EventSession', 'Ignite2026-Sessions.cache').replace(/'/g, "''")}'; $c | Select-Object sessionCode,sessionId,title,description,slideDeck,onDemand,durationInMinutes,topic,sessionLevel,audienceTypes,speakerNames | ConvertTo-Json -Depth 8 -Compress`,
], { encoding: 'utf8', maxBuffer: 32 * 1024 * 1024 }));
const metadata = new Map();
for (const entry of cache) {
  const previous = metadata.get(entry.sessionCode);
  const score = (item) => Number(Boolean(item.slideDeck)) * 2 + Number(Boolean(item.onDemand));
  if (!previous || score(entry) > score(previous)) metadata.set(entry.sessionCode, entry);
}
// Locally transcribed recordings whose official caption files were published empty.
const supplements = path.join(project, 'scripts', 'ignite-supplements');
async function optional(file) {
  try { return await text(file); }
  catch (error) { if (error.code === 'ENOENT') return ''; throw error; }
}
const rows = parseCsv(await text(path.join(source, 'sessions.csv')));
sharp.concurrency(1);
const sessions = [];
const seen = new Set();
const publicRoot = path.join(project, 'public', 'ignite2026', 'archive');
await mkdir(publicRoot, { recursive: true });
let imageCount = 0;
let missingSlideLinks = 0;
async function importSession(row) {
  const code = row.SessionCode;
  if (!/^[a-z0-9-]+$/i.test(code) || seen.has(code)) throw new Error(`Invalid or duplicate session code: ${code}`);
  seen.add(code);
  const slug = code.toLowerCase();
  const base = path.resolve(source, row.FolderPath);
  if (!base.startsWith(`${path.resolve(source)}${path.sep}`)) throw new Error(`Invalid folder: ${row.FolderPath}`);
  const files = await readdir(base);
  const info = metadata.get(code);
  if (!info) throw new Error(`Missing catalog metadata: ${code}`);
  const summaryFile = files.find((file) => file.endsWith('.summary.md'));
  const transcriptFile = files.find((file) => file.endsWith('.md') && !file.endsWith('.summary.md'));
  if (Boolean(summaryFile) !== (row.HasSummary === 'True')) throw new Error(`Summary coverage mismatch: ${code}`);
  const original = transcriptFile ? await text(path.join(base, transcriptFile)) : '';
  const rawSummary = summaryFile ? await text(path.join(base, summaryFile)) : await optional(path.join(supplements, `${code}.summary.md`));
  const recording = url(original.match(/^onDemand:\s*"([^"]+)"/m)?.[1]) ?? url(info.onDemand);
  const assetDir = path.join(publicRoot, slug);
  const assetUrl = `/ignite2026/archive/${slug}`;
  await mkdir(assetDir, { recursive: true });
  const frames = Number(row.FrameCount) > 0 ? (await readdir(path.join(base, 'frames'))).filter((file) => /\.(jpe?g|png)$/i.test(file)).sort() : [];
  if (frames.length !== Number(row.FrameCount)) throw new Error(`Frame coverage mismatch: ${code}`);
  const gallery = [];
  if (frames.length) await mkdir(path.join(assetDir, 'screenshots'), { recursive: true });
  for (let offset = 0; offset < frames.length; offset += 6) {
    gallery.push(...await Promise.all(frames.slice(offset, offset + 6).map(async (file, i) => {
      const filename = `${String(offset + i + 1).padStart(3, '0')}.webp`;
      const destination = path.join(assetDir, 'screenshots', filename);
      let exists = true;
      try { exists = (await stat(destination)).size > 0; }
      catch (error) {
        if (error.code !== 'ENOENT') throw error;
        exists = false;
      }
      let dimensions;
      if (exists) dimensions = await sharp(destination).metadata();
      else {
        const result = await sharp(await readFile(path.join(base, 'frames', file))).resize({ width: 1280, withoutEnlargement: true }).webp({ quality: 72, effort: 1 }).toFile(destination);
        dimensions = result;
      }
      const caption = file.replace(/\.[^.]+$/, '').split(' - ').slice(1).join(' - ') || `${code} recording screenshot ${offset + i + 1}`;
      return { src: `${assetUrl}/screenshots/${filename}`, alt: caption, width: dimensions.width, height: dimensions.height };
    })));
  }
  imageCount += gallery.length;
  let summary = body(rawSummary);
  // Only publish web links; source-machine paths must never leave the importer.
  summary = summary.replace(/!?\[([^\]]*)\]\((?:file:\/\/[^)]+|[A-Za-z]:[\\\/][^)]+)\)/g, '$1 (local reference not published)');
  if (/file:\/\/|[A-Za-z]:\\/.test(summary)) throw new Error(`Unresolved local link: ${code}`);
  const tokens = marked.lexer(summary);
  const intro = tokens.find((token) => token.type === 'paragraph');
  const description = plain(info.description || '');
  const excerpt = plain(intro?.text || description);
  const takeaway = tokens.findIndex((token) => token.type === 'heading' && /takeaways/i.test(token.text));
  const highlights = takeaway >= 0 && tokens[takeaway + 1]?.type === 'list' ? tokens[takeaway + 1].items.map((item) => plain(item.text)) : [];
  const officialTranscript = original.includes('\n## Transcript\n') ? original.split('\n## Transcript\n').slice(1).join('\n## Transcript\n').trim() : '';
  if (Boolean(officialTranscript) !== (row.HasTranscript === 'True')) throw new Error(`Transcript coverage mismatch: ${code}`);
  const machineTranscript = officialTranscript ? '' : (await optional(path.join(supplements, `${code}.transcript.txt`))).trim();
  const transcript = officialTranscript || machineTranscript;
  if (summaryFile && !summary) throw new Error(`Empty summary: ${code}`);
  if (summary) await writeFile(path.join(assetDir, 'summary.md'), `${summary}\n`);
  if (transcript) await writeFile(path.join(assetDir, 'transcript.txt'), `${transcript}\n`);
  const slidesUrl = url(info.slideDeck);
  if (row.HasSlides === 'True' && !slidesUrl) missingSlideLinks++;
  const list = (value) => (Array.isArray(value) ? value : typeof value === 'string' ? value.split(',') : []).map((item) => String(item).trim()).filter(Boolean);
  sessions.push({
    code, slug, title: row.Title, speakers: row.Speakers || list(info.speakerNames).join(', '),
    kind: row.Category.replaceAll('-', ' '),
    level: typeof info.sessionLevel === 'string' ? info.sessionLevel : '',
    audiences: list(info.audienceTypes),
    topics: (row.Topic ? list(row.Topic) : list(info.topic)).map((topic) => (topic === 'MAICPP' ? 'AI Cloud Partner Program' : topic)),
    duration: row.DurationMin ? Number(row.DurationMin) : Number(info.durationInMinutes) > 0 ? Number(info.durationInMinutes) : null,
    description, excerpt: excerpt.length > 260 ? `${excerpt.slice(0, 257).replace(/\s+\S*$/, '')}...` : excerpt,
    summary, highlights, gallery, thumbnail: gallery[0] ?? null,
    videoUrl: recording, slidesUrl,
    notesUrl: summary ? `${assetUrl}/summary.md` : null,
    transcriptUrl: transcript ? `${assetUrl}/transcript.txt` : null,
    machineTranscript: Boolean(machineTranscript),
    localSlidesOnly: row.HasSlides === 'True' && !slidesUrl,
    readingMinutes: summary ? Math.max(1, Math.ceil(plain(summary).split(/\s+/).length / 220)) : null,
  });
  if (sessions.length % 100 === 0) console.log(`Imported ${sessions.length}/${rows.length} sessions, ${imageCount} screenshots`);
}
for (let offset = 0; offset < rows.length; offset += 4) {
  await Promise.all(rows.slice(offset, offset + 4).map(importSession));
}
sessions.sort((a, b) => Number(b.kind === 'Keynote') - Number(a.kind === 'Keynote') || a.code.localeCompare(b.code, 'en', { numeric: true }));
const topics = [...new Set(sessions.flatMap((session) => session.topics))].sort();
const output = path.join(project, 'src', 'data', 'ignite2026');
await mkdir(output, { recursive: true });
await writeFile(path.join(output, 'index.json'), `${JSON.stringify({ importedOn: new Date().toISOString().slice(0, 10), topics, sessions })}\n`);
console.log(`Imported ${sessions.length} sessions, ${imageCount} screenshots. ${missingSlideLinks} local decks have no original download URL.`);
