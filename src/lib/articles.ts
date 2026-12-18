import { getCollection } from 'astro:content';

export async function getArticles() {
	const posts = await getCollection('blog');
	// The loader also emits aggregate stats and fallback messages without article IDs.
	return posts.filter(({ data }) => data.devToId > 0)
		.sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf());
}

export const tagUrl = (tag: string) => `/blog?${new URLSearchParams({ tag })}`;

const retiredGuides = new Map([
	['generate-random-numbers-with-net-6-1620', '.NET 6'],
	['deploy-a-net-6-web-application-to-an-azure-app-service-by-the-command-line-533j', '.NET 6'],
	['securing-net-6-minimal-api-with-auth0-4h5f', '.NET 6'],
	['auth0-implementing-a-device-flow-in-a-console-application-with-net-7-k9l', '.NET 7'],
	['auth0-implementing-a-device-flow-in-a-console-application-with-net-7-part-2-45kh', '.NET 7'],
]);

export const retiredVersion = (id: string) => retiredGuides.get(id);
export const dotnetSupport = 'https://dotnet.microsoft.com/platform/support/policy/dotnet-core';
