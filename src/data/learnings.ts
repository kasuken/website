import credlyBadges from './credly-badges.json';

export interface Badge {
	id: string;
	name: string;
	issuer: string;
	issuedOn: string;
	expiresOn: string | null;
	type: string | null;
	level: string | null;
	description: string;
	url: string;
	image: string;
}

export interface LearningNote {
	title: string;
	summary: string;
}

// Short summaries condensed from each issuer's description. Badges without
// one fall back to the first sentence of the issuer's text.
const badgeSummaries: Record<string, string> = {
	'71ce21c5-9a9d-471d-9ce6-522127ae983d': 'Using AI to find, triage, and fix software vulnerabilities, then validating the fixes.',
	'fe21dace-29c1-4c9e-a7ce-45959ad872f8': 'Using AI code assistants securely, reviewing generated changes, and countering risks like slopsquatting.',
	'6fffcee0-80ff-47d2-91b6-f363889d7b23': 'Understanding and addressing the ethical challenges of conversational AI.',
	'c3906f9e-2c8b-4640-a7a1-6698e4ab1dfa': 'Managing conversational AI risk with the EU AI Act, NIST AI RMF, and ISO/IEC 42001.',
	'e07a48ba-c02f-40ae-9293-dfc6941adf4c': 'Planning and leading migrations from Azure DevOps to GitHub.',
	'ffa2e149-1ff4-4b25-b451-f1bc8a9e8bd1': 'GitHub fundamentals and its role across the software lifecycle and the Microsoft ecosystem.',
	'3838908b-482d-4173-bb20-8da4f6c84982': 'Explaining CI/CD fundamentals and what sets GitHub Actions apart.',
	'f8584e4c-8677-4742-b006-bca4d18f1d84': 'Implementing GitHub Advanced Security, from enablement and rollout to security maturity.',
	'7980f898-b424-4817-961a-83c1951d4d09': 'Positioning GitHub Advanced Security for AI-powered, end-to-end security needs.',
	'2bbb2e8d-5f75-45a9-a18e-12e2c0608f73': 'Connecting GitHub Copilot’s impact on developer velocity to business goals.',
	'1a5fa9db-8add-4a62-8c3f-92dbd4966de8': 'The skills to enable and guide Copilot adoption across organizations.',
	'a14ded15-8825-44a7-a7d0-ce226634b4e5': 'Guiding an end-to-end Copilot rollout, from configuration to enterprise-wide adoption.',
	'918fbca0-e2a0-406d-beb6-703aed4e7fc2': 'Leading migrations to GitHub Enterprise for repositories, CI/CD, and compliance environments.',
	'250012d7-0ebe-4460-876e-3d8f590d7b00': 'Connecting the GitHub platform’s DevSecOps capabilities to business outcomes.',
	'281b6f7c-3d19-48bd-8d92-e6f704700623': 'Aligning GitHub solutions to customer outcomes across the Scale, Innovate, and Trust motions.',
	'f086939b-c301-4dec-9222-492212ed4be1': 'Modernizing enterprise CI/CD workflows with GitHub Actions.',
	'68be6dda-7359-43e9-9a20-9cfdffc51af6': 'Affiliation with GitHub’s Services and Channel Partner Program, not an individual certification.',
	'0f35ddc1-86b0-45f2-97a1-c71dc2da4d6b': 'Verified, proficient use of Copilot for refactoring, tests, and repetitive logic.',
	'cdba613e-2b93-4ef2-b243-fad3bfc31b24': 'Awarded for speaking at Experts Live Denmark 2026.',
	'592c34af-a68c-4450-a866-5489845ec405': 'Certification exam on GitHub basics: repositories, commits, branching, Markdown, and project management.',
	'b58a5c28-f2f8-4b65-8644-0ff40499d636': 'Built and submitted an app using Microsoft Graph and .NET for the March 2023 hackathon.',
	'7ecf4c77-2962-4b69-a585-c6fc2809c124': 'Designing, building, testing, and maintaining cloud applications and services on Azure.',
	'42b7bb0f-d059-4fd9-b352-b7e785c47209': 'Foundational knowledge of cloud services and how Microsoft Azure provides them.',
};

// Credly leaves these uncategorized.
const badgeTypes: Record<string, string> = {
	'7ecf4c77-2962-4b69-a585-c6fc2809c124': 'Certification',
	'42b7bb0f-d059-4fd9-b352-b7e785c47209': 'Certification',
	'68be6dda-7359-43e9-9a20-9cfdffc51af6': 'Recognition',
	'cdba613e-2b93-4ef2-b243-fad3bfc31b24': 'Recognition',
	'b58a5c28-f2f8-4b65-8644-0ff40499d636': 'Recognition',
};

// Regenerate with `npm run import-credly`; the importer stores badges in Credly's "Most Recent" order.
export const badges: Badge[] = credlyBadges.map((badge) => ({
	...badge,
	type: badge.type ?? badgeTypes[badge.id] ?? null,
	description: badgeSummaries[badge.id] ?? badge.description,
}));

// Longer notes for the Recent learnings section, condensed from each issuer's
// description. Badges without one use their short description instead.
const learningNotes: Record<string, LearningNote> = {
	'71ce21c5-9a9d-471d-9ce6-522127ae983d': {
		title: 'Finding and fixing vulnerabilities with AI',
		summary:
			'The course covers preparing sandboxes, threat models, and code for AI analysis, separating discovery from validation, triaging findings, validating fixes, and repeating analyses to account for AI nondeterminism.',
	},
	'fe21dace-29c1-4c9e-a7ce-45959ad872f8': {
		title: 'Secure AI/ML-Driven Software Development',
		summary:
			'The credential covers using AI coding assistants safely, applying secure coding practices to AI-assisted development, reviewing generated changes, and mitigating risks such as insecure MCP servers and slopsquatting.',
	},
	'6fffcee0-80ff-47d2-91b6-f363889d7b23': {
		title: 'Ethical principles for conversational AI',
		summary:
			'The credential covers evaluating privacy and data-collection risks, considering the needs of vulnerable groups such as children, and applying ethical principles to the responsible use of AI agents.',
	},
	'c3906f9e-2c8b-4640-a7a1-6698e4ab1dfa': {
		title: 'Compliance and risk for conversational AI',
		summary:
			'The credential covers applying the EU AI Act, NIST AI RMF, and ISO/IEC 42001:2023, and identifying, analyzing, and mitigating the ethical, technical, and regulatory risks of conversational AI systems.',
	},
	'a14ded15-8825-44a7-a7d0-ce226634b4e5': {
		title: 'Deploying and scaling GitHub Copilot in the enterprise',
		summary:
			'This advanced credential focuses on guiding an organization through a Copilot rollout, from initial configuration to adoption across the enterprise.',
	},
	'1a5fa9db-8add-4a62-8c3f-92dbd4966de8': {
		title: 'Core GitHub Copilot skills and application delivery',
		summary:
			'This credential covers the skills needed to enable and guide successful Copilot adoption across organizations.',
	},
	'0f35ddc1-86b0-45f2-97a1-c71dc2da4d6b': {
		title: 'Using GitHub Copilot deliberately',
		summary:
			'The proficiency badge describes using Copilot for refactoring, tests, and repetitive logic, while evaluating suggestions for correctness and maintainability.',
	},
};

// The newest learning badges, in the same order as the full badge list.
// Recognition badges (talks, hackathons, partner programs) are not learnings.
export const recentLearnings = badges
	.filter((badge) => badge.type !== 'Recognition')
	.slice(0, 4)
	.map((badge) => ({
		badge,
		title: learningNotes[badge.id]?.title ?? badge.name,
		summary: learningNotes[badge.id]?.summary ?? badge.description,
	}));
