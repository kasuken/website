export interface NavLink {
	label: string;
	href: string;
	overview?: boolean;
}

export interface NavSection extends NavLink {
	match: string[];
	children: NavLink[];
}

export const PRIMARY_NAV: NavSection[] = [
	{
		label: 'Work',
		href: '/products',
		match: ['/products', '/portfolio', '/books', '/millionjourney'],
		children: [
			{ label: 'Products', href: '/products', overview: true },
			{ label: 'Portfolio', href: '/portfolio' },
			{ label: 'Books', href: '/books' },
			{ label: 'Million Journey', href: '/millionjourney' },
		],
	},
	{
		label: 'Learn',
		href: '/blog',
		match: ['/blog', '/learnings', '/resources', '/events', '/newsletter', '/live'],
		children: [
			{ label: 'Writing', href: '/blog', overview: true },
			{ label: 'Recent learnings', href: '/learnings' },
			{ label: 'Resources', href: '/resources' },
			{ label: 'Events', href: '/events' },
			{ label: 'Newsletter', href: '/newsletter' },
			{ label: 'Live', href: '/live' },
		],
	},
	{
		label: 'Speaking',
		href: '/speaking',
		match: ['/speaking', '/invite', '/press-kit'],
		children: [
			{ label: 'Overview', href: '/speaking', overview: true },
			{ label: 'Invite me', href: '/invite' },
			{ label: 'Press kit', href: '/press-kit' },
		],
	},
	{
		label: 'Mentoring',
		href: '/mentor',
		match: ['/mentor', '/office-hours', '/courses'],
		children: [
			{ label: 'Overview', href: '/mentor', overview: true },
			{ label: 'Office hours', href: '/office-hours' },
			{ label: 'Courses', href: '/courses' },
		],
	},
	{
		label: 'About',
		href: '/about',
		match: ['/about', '/hobbies', '/resume', '/now', '/uses', '/activities', '/ai', '/contact', '/socials', '/photos'],
		children: [
			{ label: 'Story', href: '/about', overview: true },
			{ label: 'Hobbies', href: '/hobbies' },
			{ label: 'Resume', href: '/resume' },
			{ label: 'Now', href: '/now' },
			{ label: 'Uses', href: '/uses' },
			{ label: 'Dashboard', href: '/activities' },
			{ label: 'AI manifesto', href: '/ai' },
			{ label: 'Photos', href: '/photos' },
			{ label: 'Socials', href: '/socials' },
			{ label: 'Contact', href: '/contact' },
		],
	},
];

export const MISC_NAV: NavLink[] = [
	{ label: 'RSS feed', href: '/rss.xml' },
	{ label: 'Archived tutorials', href: '/archive' },
	{ label: 'Colophon', href: '/colophon' },
	{ label: 'Site history', href: '/history' },
	{ label: 'Style guide', href: '/style-guide' },
	{ label: 'Guestbook', href: '/guestbook' },
	{ label: 'Scavenger hunt', href: '/hunt' },
];

export const SOCIAL_NAV: NavLink[] = [
	{ label: 'GitHub', href: 'https://github.com/kasuken' },
	{ label: 'LinkedIn', href: 'https://linkedin.com/in/bartolesiemanuele' },
	{ label: 'Dev.to', href: 'https://dev.to/kasuken' },
	{ label: 'X', href: 'https://x.com/kasuken' },
];

export const PUBLIC_PROFILES = [
	...SOCIAL_NAV,
	{ label: 'Sessionize', href: 'https://sessionize.com/emanuelebartolesi/' },
	{ label: 'Twitch', href: 'https://twitch.tv/kasuken' },
];

export const BOOKING_CTA: NavLink = { label: 'Book mentoring', href: '/mentor' };

function matches(pathname: string, prefix: string): boolean {
	const path = pathname.replace(/\/+$/, '') || '/';
	return path === prefix || path.startsWith(`${prefix}/`);
}

export function sectionFor(pathname: string): NavSection | undefined {
	return PRIMARY_NAV.find((section) => section.match.some((prefix) => matches(pathname, prefix)));
}

export function activeChild(section: NavSection | undefined, pathname: string): string | undefined {
	if (!section) return undefined;
	const matchesInSection = section.children.filter((child) => matches(pathname, child.href));
	return matchesInSection.sort((a, b) => b.href.length - a.href.length)[0]?.href;
}
