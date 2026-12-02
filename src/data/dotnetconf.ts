import archive from './dotnetconf2026/index.json';
import { marked, Renderer } from 'marked';

export const conference = archive;
export const sessions = archive.sessions;
export const topics = archive.topics;
export type ConferenceSession = (typeof sessions)[number];
const summaries = import.meta.glob<string>('./dotnetconf2026/*.md', { query: '?raw', import: 'default', eager: true });

export function escapeHtml(value: string) {
  return value.replace(/[&<>"']/g, (character) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[character]!);
}

function safeUrl(value: string) {
  return /^(https?:\/\/|\/(?!\/)|#)/i.test(value) ? escapeHtml(value) : '';
}

export function renderSession(slug: string) {
  const markdown = summaries[`./dotnetconf2026/${slug}.md`];
  if (!markdown) throw new Error(`Missing .NET Conf summary: ${slug}`);
  const contents: { id: string; text: string; depth: number }[] = [];
  const identifiers = new Map<string, number>();
  const renderer = new Renderer();
  renderer.heading = function (token) {
    const text = token.text.replace(/[*`]/g, '');
    const base = text.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'section';
    const count = identifiers.get(base) ?? 0;
    identifiers.set(base, count + 1);
    const id = count ? `${base}-${count + 1}` : base;
    if (token.depth <= 3) contents.push({ id, text, depth: token.depth });
    return `<h${token.depth} id="${id}">${this.parser.parseInline(token.tokens)}</h${token.depth}>`;
  };
  renderer.html = ({ text }) => /^<br\s*\/?>$/i.test(text.trim()) ? '<br>' : escapeHtml(text);
  renderer.link = function ({ href, tokens }) {
    const label = this.parser.parseInline(tokens);
    const url = safeUrl(href);
    return url ? `<a href="${url}">${label}</a>` : label;
  };
  renderer.image = ({ href, text }) => {
    const url = safeUrl(href);
    const caption = escapeHtml(text);
    return url ? `<figure><a href="${url}" aria-label="Open screenshot: ${caption}"><img src="${url}" alt="${caption}" loading="lazy" decoding="async" width="1280" height="720"></a><figcaption>${caption}</figcaption></figure>` : caption;
  };
  const html = marked.parse(markdown, { renderer, async: false });
  return { html, contents };
}
