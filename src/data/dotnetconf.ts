import archive from './dotnetconf2026/index.json';
import { renderConferenceMarkdown } from './conference-markdown';
export { escapeHtml } from './conference-markdown';

export const conference = archive;
export const conferencePath = '/events/dotnetconf2026';
export const sessions = archive.sessions;
export const topics = archive.topics;
const summaries = import.meta.glob<string>('./dotnetconf2026/*.md', { query: '?raw', import: 'default', eager: true });

export function renderSession(slug: string) {
  const markdown = summaries[`./dotnetconf2026/${slug}.md`];
  if (!markdown) throw new Error(`Missing .NET Conf summary: ${slug}`);
  return renderConferenceMarkdown(markdown);
}
