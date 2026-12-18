// Positions match the focal points used for the four downloadable JPEG crops.
export const PHOTOS = [
	{ id: 'zurich', name: 'Zurich portrait', position: '55% 18%', alt: 'Emanuele Bartolesi wearing a navy hoodie and cap at CollabDays Zurich', caption: 'CollabDays Zurich, 2023' },
	{ id: 'netherlands', name: 'AI Netherlands', position: '0% 0%', alt: 'Emanuele smiling on stage next to his laptop', caption: 'A moment between slides at AI Netherlands, 2026' },
	{ id: 'profile', name: 'Side profile', position: '42% 25%', alt: 'Emanuele in profile wearing a headset microphone', caption: 'At the microphone, Experts Live Europe, 2024' },
	{ id: 'experts-live', name: 'Experts Live Europe', position: '20% 10%', alt: 'Emanuele presenting against the purple Experts Live Europe backdrop', caption: 'On stage at Experts Live Europe, 2024' },
	{ id: 'codemotion', name: 'Codemotion', position: '37% 12%', alt: 'Black and white photo of Emanuele raising his hand while speaking into a microphone', caption: 'A show of hands at Codemotion, 2024' },
	{ id: 'keynote', name: 'Wide stage view', position: '56% 60%', alt: 'Emanuele standing in front of a large illuminated screen at AI Netherlands', caption: 'The stage at AI Netherlands, 2026' },
] as const;

export const SPEAKER_FACTS = [
	{ label: 'Based in', value: 'Zurich, Switzerland' },
	{ label: 'Languages', value: 'English and Italian' },
	{ label: 'Formats', value: 'In person and online' },
];

export const BIOS = [
	{
		id: 'short',
		label: 'Short',
		text: 'Emanuele Bartolesi is a GitHub Technical Lead, a twelve-time Microsoft MVP, and a four-time GitHub Star, named GitHub Star of the Year in 2023. He builds products on .NET and Azure and writes about what he learns along the way.',
	},
	{
		id: 'medium',
		label: 'Medium',
		text: 'Emanuele Bartolesi is a GitHub Technical Lead with more than 20 years in software as a developer, consultant, trainer, and speaker. He is a twelve-time Microsoft MVP and a four-time GitHub Star, and was named GitHub Star of the Year in 2023. Based in Zurich, he speaks at conferences and meetups about Azure, GitHub, DevOps, .NET, and AI. He wrote a book on Minimal APIs in ASP.NET Core and teaches "Learning GitHub" on LinkedIn Learning.',
	},
	{
		id: 'long',
		label: 'Long',
		text: 'Emanuele Bartolesi is a GitHub Technical Lead with more than 20 years in software as a developer, consultant, trainer, and speaker. He has designed and delivered systems for e-commerce, banking, insurance, and healthcare, working mostly with .NET, front-end technologies, and Microsoft Azure. He is a twelve-time Microsoft MVP and a four-time GitHub Star, and was named GitHub Star of the Year in 2023. Based in Zurich, he is active in local and international communities and speaks at conferences and meetups about Azure, GitHub, DevOps, .NET, and AI. He wrote a book on Minimal APIs in ASP.NET Core and teaches "Learning GitHub" on LinkedIn Learning. Outside client work he builds his own SaaS products in the open, writes on dev.to, live-codes on Twitch, and mentors other developers.',
	},
];
