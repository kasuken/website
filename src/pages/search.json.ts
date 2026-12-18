import type { APIRoute } from 'astro';
import { getArticles } from '../lib/articles';

export const prerender = false;

export const GET: APIRoute = async () => {
	const posts = await getArticles();
	return Response.json(posts.map(({ id, data }) => ({
		title: data.title,
		href: `/blog/${encodeURIComponent(id)}/`,
		terms: [data.title, ...(data.tags ?? []), data.description].join(' ').toLowerCase(),
	})), { headers: { 'Cache-Control': 'public, max-age=300' } });
};
