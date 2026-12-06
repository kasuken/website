import archive from './build2026/index.json';
import verifiedSlideLinks from './build2026/slides.json';

export const conference = archive;
export const conferencePath = '/events/build2026';
const slideLinks: Record<string, string> = verifiedSlideLinks;
export const sessions = archive.sessions
  .map((session) => ({ ...session, slidesUrl: slideLinks[session.code] ?? null }))
  .filter((session) => Boolean(session.videoUrl || session.notesUrl || session.transcriptUrl || session.gallery.length || session.slidesUrl));
export const topics = archive.topics;
export const kinds = [...new Set(sessions.map((session) => session.kind))].sort();
export const pageSize = 24;
export const topicId = (topic: string) => topic.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/-$/, '');
export const coverage = {
  notes: sessions.filter((session) => session.notesUrl).length,
  videos: sessions.filter((session) => session.videoUrl).length,
  slides: sessions.filter((session) => session.slidesUrl).length,
  transcripts: sessions.filter((session) => session.transcriptUrl).length,
  screenshots: sessions.reduce((total, session) => total + session.gallery.length, 0),
};
const searchable = new Map(sessions.map((session) => [session.slug, `${session.code} ${session.title} ${session.speakers} ${session.description} ${session.summary} ${session.topics.join(' ')}`.normalize('NFKC').toLowerCase()]));
export const resourceOptions = [
  { id: 'notes', label: 'With notes' },
  { id: 'video', label: 'With recording' },
  { id: 'slides', label: 'With slide download' },
  { id: 'transcript', label: 'With transcript' },
  { id: 'screenshots', label: 'With screenshots' },
  { id: 'no-recording', label: 'Without recording link' },
];

export function filterLibrary(params: URLSearchParams) {
  const q = (params.get('q') ?? '').trim().slice(0, 200);
  const topic = [...topics, 'Uncategorized'].find((name) => topicId(name) === params.get('topic')) ?? '';
  const kind = kinds.includes(params.get('type') ?? '') ? params.get('type')! : '';
  const resource = resourceOptions.some((option) => option.id === params.get('resource')) ? params.get('resource')! : '';
  const duration = ['short', 'medium', 'long'].includes(params.get('duration') ?? '') ? params.get('duration')! : '';
  const sort = ['title', 'duration'].includes(params.get('sort') ?? '') ? params.get('sort')! : 'code';
  const words = q.normalize('NFKC').toLowerCase().split(/\s+/).filter(Boolean);
  const matching = sessions.filter((session) =>
    words.every((word) => searchable.get(session.slug)!.includes(word))
    && (!topic || (topic === 'Uncategorized' ? !session.topics.length : session.topics.includes(topic)))
    && (!kind || session.kind === kind)
    && (!duration || (session.duration !== null && (duration === 'short' ? session.duration <= 20 : duration === 'medium' ? session.duration > 20 && session.duration <= 45 : session.duration > 45)))
    && (!resource || (resource === 'notes' ? session.notesUrl : resource === 'video' ? session.videoUrl : resource === 'slides' ? session.slidesUrl : resource === 'transcript' ? session.transcriptUrl : resource === 'screenshots' ? session.gallery.length : !session.videoUrl))
  );
  if (sort === 'title') matching.sort((a, b) => a.title.localeCompare(b.title));
  if (sort === 'duration') matching.sort((a, b) => (a.duration ?? Infinity) - (b.duration ?? Infinity));
  const pages = Math.max(1, Math.ceil(matching.length / pageSize));
  const requestedPage = Number(params.get('page') ?? 1);
  const page = Number.isSafeInteger(requestedPage) ? Math.min(pages, Math.max(1, requestedPage)) : 1;
  const state = { q, topic: topic ? topicId(topic) : '', type: kind, resource, duration, sort };
  const link = (changes: Record<string, string | number> = {}) => {
    const query = new URLSearchParams();
    for (const [key, value] of Object.entries({ ...state, ...changes })) {
      if (value !== '' && !(key === 'sort' && value === 'code') && !(key === 'page' && value === 1)) query.set(key, String(value));
    }
    return `${conferencePath}${query.size ? `?${query}` : ''}`;
  };
  return { ...state, topicName: topic, matching, page, pages, link, visible: matching.slice((page - 1) * pageSize, page * pageSize) };
}
