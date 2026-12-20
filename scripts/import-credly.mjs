import { mkdir, readdir, rm, writeFile } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const user = process.argv[2] ?? 'emanuele-bartolesi';
const size = 320;
const root = path.resolve(import.meta.dirname, '..');
const imageDir = path.join(root, 'public/img/badges');
const dataFile = path.join(root, 'src/data/credly-badges.json');

async function fetchJson(url) {
	const response = await fetch(url, { headers: { Accept: 'application/json' } });
	if (!response.ok) throw new Error(`${url} returned HTTP ${response.status}`);
	return response.json();
}

const records = [];
for (let page = 1, pages = 1; page <= pages; page++) {
	const { data, metadata } = await fetchJson(`https://www.credly.com/users/${user}/badges.json?page=${page}&page_size=48`);
	records.push(...data);
	pages = metadata?.total_pages ?? 1;
}

const firstSentence = (text) => text.replace(/\s+/g, ' ').trim().split(/(?<=[.!?])\s+(?=[A-Z])/)[0];

const badges = records
	.filter((badge) => badge.public && badge.state === 'accepted')
	.map((badge) => ({
		id: badge.id,
		name: badge.badge_template.name.trim(),
		issuer: (badge.issuer.entities.find((entry) => entry.primary) ?? badge.issuer.entities[0]).entity.name,
		issuedOn: badge.issued_at_date,
		expiresOn: badge.expires_at_date,
		type: badge.badge_template.type_category ?? null,
		level: badge.badge_template.level ?? null,
		description: firstSentence(badge.badge_template.description ?? ''),
		url: `https://www.credly.com/badges/${badge.id}`,
		image: `/img/badges/${badge.id}.webp`,
		issuedAt: Date.parse(badge.issued_at),
		source: badge.image_url ?? badge.badge_template.image_url,
	}))
	// Matches Credly's "Most Recent" order: exact issue time, then name for ties.
	.sort((a, b) => b.issuedAt - a.issuedAt || a.name.localeCompare(b.name));

// An empty result would wipe every badge and image, so treat it as a failed import.
if (badges.length === 0) throw new Error(`No public badges found for ${user}; keeping the existing data.`);

await mkdir(imageDir, { recursive: true });
for (const badge of badges) {
	const destination = path.join(root, 'public', badge.image);
	if (existsSync(destination) && (await sharp(destination).metadata()).width === size) continue;
	const response = await fetch(badge.source);
	if (!response.ok) throw new Error(`${badge.source} returned HTTP ${response.status}`);
	const image = await sharp(Buffer.from(await response.arrayBuffer()))
		.resize({ width: size, height: size, fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } })
		.webp({ quality: 82 })
		.toBuffer();
	await writeFile(destination, image);
}

const keep = new Set(badges.map(({ id }) => `${id}.webp`));
for (const file of await readdir(imageDir)) {
	if (!keep.has(file)) await rm(path.join(imageDir, file));
}

await writeFile(dataFile, `${JSON.stringify(badges.map(({ source, issuedAt, ...badge }) => badge), null, '\t')}\n`);
console.log(`Imported ${badges.length} badges for ${user}.`);
