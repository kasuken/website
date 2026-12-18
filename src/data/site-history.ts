// Newest first. Only add an entry for a meaningful editorial revision.
export const revisions = [
	{
		date: '2026-12-18',
		title: 'Finding a post without knowing its title',
		text: 'Topics now have shareable links, and search matches article descriptions and tags. The article index only loads when someone starts typing, so visitors who already know where to go can skip the download.',
		href: '/blog',
		link: 'Browse writing by topic',
	},
	{
		date: '2026-12-17',
		title: 'A shorter path from a talk to an invitation',
		text: 'The speaking page used to send organisers to a general contact form. Carrying the talk title into a dedicated invitation saves a round trip, and the press kit keeps the bio and photo crops together. Both forms still use the same delivery service.',
		href: '/speaking',
		link: 'Speaking',
	},
	{
		date: '2026-12-06',
		title: 'An archive is more than a list of videos',
		text: 'A conference can list hundreds of sessions without recording every one. The Ignite library keeps the complete catalogue and labels missing recordings. Build takes a narrower approach: its list only shows sessions with something to read, watch or download.',
		href: '/events',
		link: 'Conference libraries',
	},
	{
		date: '2026-11-12',
		title: 'One page per product',
		text: 'A comparison table helps people choose a tool, but makes a poor destination for a detailed walkthrough. Each product now has its own address for screenshots and related articles. Both views read the same product data, so a status change only needs one edit.',
		href: '/products',
		link: 'Compare products',
	},
	{
		date: '2026-10-18',
		title: 'Reference material needs a review date',
		text: 'Model prices and plan limits change faster than most tutorials. Keeping guides separate from chronological posts makes it possible to update a table in place, show when it was reviewed and point readers to the original documentation.',
		href: '/resources',
		link: 'Resources',
	},
	{
		date: '2025-08-17',
		title: 'An Astro site with more than one palette',
		text: 'Most of this site is text, images and links. Astro lets the server deliver that as HTML and leaves JavaScript for interactions such as the theme switcher. The tradeoff is keeping the first paint in sync with the saved preference. The site now uses shared colour tokens so the same components work in light, dark and synthwave.',
		href: '/style-guide',
		link: 'The current design',
	},
];
