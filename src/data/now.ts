export interface NowLink {
	label: string;
	href: string;
}

export interface NowFocus {
	id: string;
	title: string;
	description: string;
	links?: NowLink[];
}

export const nowUpdatedAt = '2026-12-19';

export const nowFocus: NowFocus[] = [
	{
		id: 'products',
		title: 'Developing SaaS products',
		description: "I'm developing my SaaS products.",
		links: [{ label: 'Explore the products', href: '/products' }],
	},
	{
		id: 'ai-tools',
		title: 'Learning and teaching AI tools',
		description: "I'm learning and teaching AI tools such as GitHub Copilot, Claude Code, and Codex.",
		links: [
			{ label: 'Browse AI tool guides', href: '/resources' },
			{ label: 'Read my AI manifesto', href: '/ai' },
		],
	},
	{
		id: 'security',
		title: 'Revisiting security',
		description: "I'm revisiting security and exploring a possible future move toward ethical hacking or something similar. It's an idea I'm exploring, not a decision yet.",
	},
];
