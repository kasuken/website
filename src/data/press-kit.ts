// Positions match the focal points used for the four downloadable JPEG crops.
export const PHOTOS = [
	{ id: 'zurich', name: 'Zurich portrait', position: '55% 18%', alt: 'Emanuele Bartolesi wearing a navy hoodie and cap at CollabDays Zurich', caption: 'CollabDays Zurich, 2023' },
	{ id: 'netherlands', name: 'AI Netherlands', position: '0% 0%', alt: 'Emanuele smiling on stage next to his laptop', caption: 'A moment between slides at AI Netherlands, 2026' },
	{ id: 'profile', name: 'Side profile', position: '42% 25%', alt: 'Emanuele in profile wearing a headset microphone', caption: 'At the microphone, Experts Live Europe, 2024' },
	{ id: 'experts-live', name: 'Experts Live Europe', position: '20% 10%', alt: 'Emanuele presenting against the purple Experts Live Europe backdrop', caption: 'On stage at Experts Live Europe, 2024' },
	{ id: 'codemotion', name: 'Codemotion', position: '37% 12%', alt: 'Black and white photo of Emanuele raising his hand while speaking into a microphone', caption: 'A show of hands at Codemotion, 2024' },
	{ id: 'keynote', name: 'Wide stage view', position: '56% 60%', alt: 'Emanuele standing in front of a large illuminated screen at AI Netherlands', caption: 'The stage at AI Netherlands, 2026' },
	{ id: 'codemotion-stage', name: 'Codemotion stage', position: '43% 0%', alt: 'Emanuele laughing on stage in a blue Codemotion T-shirt and lanyard', caption: 'All smiles on stage at Codemotion, 2022' },
	{ id: 'fireside', name: 'Seated on stage', position: '66% 20%', alt: 'Emanuele laughing on a stool on a blue-lit stage, holding his laptop', caption: 'Taking a seat on stage at Codemotion, 2022' },
	{ id: 'hello', name: 'Nice to meet you', position: '47% 0%', alt: 'Emanuele with his hands on his hips in front of an orange Codemotion banner that reads Nice to meet you', caption: 'Saying hello at Codemotion, 2022' },
] as const;

// Event photos used around the site; these previews have no press downloads.
export const MOMENTS = [
	{ id: 'selfie', position: '30% 50%', alt: 'Emanuele taking a selfie on stage in front of the title slide of his ASP.NET Core Minimal API talk', caption: 'A selfie on stage at Codemotion, 2024' },
	{ id: 'explaining', position: '60% 40%', alt: 'Emanuele gesturing as he explains the PowerShell code of an Azure Function shown on a large screen', caption: 'Walking through an Azure Function at Experts Live Netherlands, 2023' },
	{ id: 'wpc-demo', position: '50% 50%', alt: 'Emanuele at the podium below a large screen showing the Microsoft Teams app generator in a terminal', caption: 'Generating a Teams app live at WPC, Milan, 2022' },
	{ id: 'vlog', position: '50% 30%', alt: 'Emanuele filming himself with a phone on a gimbal in a busy conference hall', caption: 'Recording a video at Codemotion, 2022' },
	{ id: 'experts-live-gitflow-session', position: '50% 50%', width: 960, height: 540, alt: 'Emanuele presenting his Git and GitFlow for PowerShell session to the audience', caption: 'Presenting Git and GitFlow for PowerShell at Experts Live Europe, 2023' },
	{ id: 'experts-live-functions-session', position: '50% 50%', width: 960, height: 640, alt: 'Emanuele presenting a session on PowerShell and Azure Functions', caption: 'Presenting PowerShell and Azure Functions at Experts Live Europe, 2023' },
	{ id: 'experts-live-career-panel', position: '50% 50%', width: 960, height: 640, alt: 'Emanuele speaking on a panel about careers in tech at Experts Live Europe', caption: 'Discussing careers in tech at Experts Live Europe, 2023' },
	{ id: 'nova-2023-star', position: '50% 50%', width: 750, height: 1000, alt: 'Emanuele posing with a large GitHub Star prop beneath the Nova 2023 projection', caption: 'Taking “GitHub Star” literally at Nova, 2023' },
] as const;

export const SITE_PHOTOS = [...PHOTOS, ...MOMENTS];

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
