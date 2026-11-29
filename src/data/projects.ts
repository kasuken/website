export interface Project {
  id: string;
  title: string;
  description: string;
  longDescription?: string;
  technologies: string[];
  githubUrl?: string;
  liveUrl?: string;
  marketplaceUrl?: string;
  imageUrl?: string;
  imageAlt?: string;
  imageWidth?: number;
  imageHeight?: number;
  /** CSS background for the letterbox around the image, so wide art bleeds to the frame edges. */
  imageBackground?: string;
  /** Square Marketplace icon, shown where a project has no screenshot card. */
  iconUrl?: string;
  /** 'status-bar' groups small status bar extensions into one shared card. */
  presentation?: 'card' | 'status-bar';
  featured: boolean;
  category: 'web' | 'api' | 'extension' | 'vscode' | 'mobile' | 'desktop' | 'library' | 'tool' | 'other';
  status: 'completed' | 'in-progress' | 'archived';
  startDate?: string;
  endDate?: string;
}

// Descriptions and screenshots come from the linked Marketplace listings.
export const projects: Project[] = [
  {
    id: 'vscode-copilot-insights',
    title: 'Copilot Insights',
    description: 'See your GitHub Copilot plan, quotas, reset window, and AI credit usage trends directly inside VS Code.',
    technologies: ['TypeScript', 'VS Code Extension', 'GitHub API'],
    githubUrl: 'https://github.com/kasuken/vscode-copilot-insights',
    marketplaceUrl: 'https://marketplace.visualstudio.com/items?itemName=emanuelebartolesi.vscode-copilot-insights',
    featured: true,
    category: 'vscode',
    status: 'in-progress',
    startDate: '2024-12',
    imageUrl: '/portfolio/copilot-insights.webp',
    imageAlt: 'Copilot Insights sidebar showing AI credit quotas, remaining allowance, and pacing guidance.',
    imageWidth: 652,
    imageHeight: 817
  },
  {
    id: 'vscode-skywindow',
    title: 'Sky Window',
    description: 'The sky outside, live in VS Code: the sun, moon, clouds, rain and snow where you are, with a 12-hour forecast in the side bar and the weather in the status bar.',
    technologies: ['VS Code Extension', 'Canvas', 'Open-Meteo'],
    githubUrl: 'https://github.com/kasuken/vscode-skywindow',
    marketplaceUrl: 'https://marketplace.visualstudio.com/items?itemName=emanuelebartolesi.vscode-skywindow',
    featured: false,
    category: 'vscode',
    status: 'completed',
    startDate: '2026-11',
    // Source: https://github.com/kasuken/vscode-skywindow/blob/main/docs/banner.png
    imageUrl: '/portfolio/skywindow.webp',
    imageAlt: 'Sky Window banner: the Explorer section showing a partly cloudy sunset over hills with a 12-hour forecast, using demo weather for Amsterdam.',
    imageWidth: 1280,
    imageHeight: 640,
    // Matches the banner's top and bottom rows.
    imageBackground: 'linear-gradient(180deg, #080b22 0%, #11142c 100%)'
  },
  {
    id: 'taskdeck',
    title: 'TaskDeck',
    description: 'A control center to manage and launch VS Code tasks with an elegant side panel interface.',
    technologies: ['VS Code Extension'],
    githubUrl: 'https://github.com/kasuken/vscode-taskdeck',
    marketplaceUrl: 'https://marketplace.visualstudio.com/items?itemName=emanuelebartolesi.taskdeck',
    featured: false,
    category: 'vscode',
    status: 'completed',
    imageUrl: '/portfolio/taskdeck.webp',
    imageAlt: 'TaskDeck demo showing workspace tasks, run buttons, and the favorite action in the VS Code sidebar.',
    imageWidth: 633,
    imageHeight: 664
  },
  {
    id: 'vscode-slidev-studio',
    title: 'Slidev Studio',
    description: 'Slidev Studio brings a presentation-first workflow to Slidev: choose a deck, browse its slides, edit Markdown, and present.',
    technologies: ['VS Code Extension', 'Slidev', 'Markdown'],
    githubUrl: 'https://github.com/kasuken/vscode-slidev-studio',
    marketplaceUrl: 'https://marketplace.visualstudio.com/items?itemName=emanuelebartolesi.vscode-slidev-studio',
    featured: false,
    category: 'vscode',
    status: 'in-progress',
    imageUrl: '/portfolio/slidev-studio.webp',
    imageAlt: 'Slidev Studio running in VS Code with rendered slide thumbnails, Markdown source, and live preview.',
    imageWidth: 1600,
    imageHeight: 874
  },
  {
    id: 'vscode-carbonbit',
    title: 'CarbonBit',
    description: 'CarbonBit is a VS Code extension that turns your AI coding activity into understandable environmental impact estimates.',
    technologies: ['VS Code Extension', 'AI', 'Sustainability'],
    githubUrl: 'https://github.com/kasuken/vscode-carbonbit',
    marketplaceUrl: 'https://marketplace.visualstudio.com/items?itemName=emanuelebartolesi.vscode-carbonbit',
    featured: false,
    category: 'vscode',
    status: 'completed',
    imageUrl: '/portfolio/carbonbit.webp',
    imageAlt: 'CarbonBit with a pixel planet, live AI activity, and estimated CO₂e and water impact using sample data.',
    imageWidth: 1600,
    imageHeight: 956
  },
  {
    id: 'vscode-aiquota',
    title: 'AI Quota',
    description: 'Track remaining quota and reset times for Claude, ChatGPT / Codex, Antigravity, GitHub Copilot, OpenCode Go, and Freebuff without leaving your editor.',
    technologies: ['VS Code Extension', 'AI', 'Usage Monitoring'],
    githubUrl: 'https://github.com/kasuken/vscode-aiquota',
    marketplaceUrl: 'https://marketplace.visualstudio.com/items?itemName=emanuelebartolesi.vscode-aiquota',
    featured: false,
    category: 'vscode',
    status: 'completed',
    imageUrl: '/portfolio/aiquota.webp',
    imageAlt: 'AI Quota sidebar and dashboard showing provider allowances and reset times with clearly labeled sample accounts.',
    imageWidth: 1200,
    imageHeight: 900
  },
  {
    id: 'vscode-repoboard',
    title: 'Repo Board',
    description: 'Discover your local Git repositories and manage them on one board in VS Code. See uncommitted changes and commits to pull or push, switch projects quickly, and fetch or pull across repositories.',
    technologies: ['VS Code Extension', 'Git'],
    githubUrl: 'https://github.com/kasuken/vscode-repoboard',
    marketplaceUrl: 'https://marketplace.visualstudio.com/items?itemName=emanuelebartolesi.vscode-repoboard',
    featured: false,
    category: 'vscode',
    status: 'completed',
    // Source: https://github.com/kasuken/vscode-repoboard/blob/main/images/attention.png
    imageUrl: '/portfolio/repoboard.webp',
    imageAlt: 'Repo Board in VS Code showing repositories with uncommitted changes, branch names, and ahead or behind counts.',
    imageWidth: 2160,
    imageHeight: 1350
  },
  // Status bar extensions: one readout each, shown together in a single card.
  // Screenshots: https://github.com/kasuken/vscodeextensions/tree/master/<id>/images
  {
    id: 'current-weather',
    title: 'Current Weather',
    description: 'Current weather near your IP-based location in the status bar. Refreshes every 30 minutes, no API key needed.',
    technologies: ['VS Code Extension', 'Open-Meteo'],
    githubUrl: 'https://github.com/kasuken/vscodeextensions/tree/master/current-weather',
    marketplaceUrl: 'https://marketplace.visualstudio.com/items?itemName=emanuelebartolesi.current-weather',
    featured: false,
    category: 'vscode',
    status: 'completed',
    presentation: 'status-bar',
    iconUrl: '/portfolio/current-weather-icon.webp',
    imageUrl: '/portfolio/current-weather-statusbar.webp',
    imageAlt: 'Current Weather: status bar item showing overcast weather and 12°C in Seattle.',
    imageWidth: 149,
    imageHeight: 39
  },
  {
    id: 'weatherbar',
    title: 'WeatherBar',
    description: 'Current weather for a city in your status bar, with feels-like temperature, Celsius or Fahrenheit, and a refresh interval you choose.',
    technologies: ['VS Code Extension', 'Open-Meteo'],
    githubUrl: 'https://github.com/kasuken/vscodeextensions/tree/master/weatherbar',
    marketplaceUrl: 'https://marketplace.visualstudio.com/items?itemName=emanuelebartolesi.weatherbar',
    featured: false,
    category: 'vscode',
    status: 'completed',
    presentation: 'status-bar',
    iconUrl: '/portfolio/weatherbar-icon.webp',
    imageUrl: '/portfolio/weatherbar-statusbar.webp',
    imageAlt: 'WeatherBar: status bar item showing partly cloudy weather and 18°C in London.',
    imageWidth: 156,
    imageHeight: 39
  },
  {
    id: 'bitcoin-bar',
    title: 'Bitcoin Bar',
    description: 'Daily Bitcoin rates in your status bar, in USD, EUR, GBP, JPY, CAD or AUD. No account or API key needed.',
    technologies: ['VS Code Extension'],
    githubUrl: 'https://github.com/kasuken/vscodeextensions/tree/master/bitcoin-bar',
    marketplaceUrl: 'https://marketplace.visualstudio.com/items?itemName=emanuelebartolesi.bitcoin-bar',
    featured: false,
    category: 'vscode',
    status: 'completed',
    presentation: 'status-bar',
    iconUrl: '/portfolio/bitcoin-bar-icon.webp',
    imageUrl: '/portfolio/bitcoin-bar-statusbar.webp',
    imageAlt: 'Bitcoin Bar: status bar item showing a sample Bitcoin price of $90,542.37.',
    imageWidth: 166,
    imageHeight: 39
  }
];

// Helper functions
export function getFeaturedProjects(): Project[] {
  return projects.filter(project => project.featured);
}

export function getProjectsByCategory(category: Project['category']): Project[] {
  return projects.filter(project => project.category === category);
}

export function getProjectsByStatus(status: Project['status']): Project[] {
  return projects.filter(project => project.status === status);
}

export function getProjectById(id: string): Project | undefined {
  return projects.find(project => project.id === id);
}

export const categories = [
  { key: 'all', label: '📋 All Projects' },
  { key: 'web', label: '🌐 Web Applications' },
  { key: 'api', label: '🔌 APIs' },
  { key: 'extension', label: '🧩 Browser Extensions' },
  { key: 'vscode', label: '💻 VS Code Extensions' },
  { key: 'mobile', label: '📱 Mobile Apps' },
  { key: 'desktop', label: '🖥️ Desktop Applications' },
  { key: 'library', label: '📦 Libraries & Packages' },
  { key: 'tool', label: '🛠️ Tools & Utilities' },
  { key: 'other', label: '🎯 Other' }
] as const;
