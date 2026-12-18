import { getArticles } from '../lib/articles';
import rss from '@astrojs/rss';
import { SITE_DESCRIPTION, SITE_TITLE } from '../consts';

export const prerender = false;

export async function GET(context) {
	const { request, url } = context;
	const browser = request.headers.get('sec-fetch-dest') === 'document'
		&& request.headers.get('accept')?.includes('text/html') && !url.searchParams.has('raw');
	const response = browser ? await context.rewrite('/feed') : await rss({
		title: SITE_TITLE,
		description: SITE_DESCRIPTION,
		site: context.site,
		items: (await getArticles()).map((post) => ({
			title: post.data.title,
			description: post.data.description,
			pubDate: post.data.pubDate,
			link: `/blog/${post.id}/`,
		})),
	});
	response.headers.append('Vary', 'Accept, Sec-Fetch-Dest');
	return response;
}
