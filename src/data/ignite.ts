import archive from './ignite2026/index.json';

export const conference = archive;
export const conferencePath = '/events/ignite2026';
export const sessions = archive.sessions;
export const topics = archive.topics;
export const kinds = [...new Set(sessions.map((session) => session.kind))].sort();
export const levels = [...new Set(sessions.map((session) => session.level).filter(Boolean))].sort();
export const audiences = [...new Set(sessions.flatMap((session) => session.audiences))].sort();
export const levelId = (level: string) => level.match(/\d{3}/)?.[0] ?? '';
export const pageSize = 24;
export const listPageSize = 100;
export const topicId = (topic: string) => topic.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/-$/, '');
export const coverage = {
  notes: sessions.filter((session) => session.notesUrl).length,
  videos: sessions.filter((session) => session.videoUrl).length,
  slides: sessions.filter((session) => session.slidesUrl).length,
  screenshots: sessions.reduce((total, session) => total + session.gallery.length, 0),
};
const searchable = new Map(sessions.map((session) => [session.slug, `${session.code} ${session.title} ${session.speakers} ${session.description} ${session.summary} ${session.topics.join(' ')}`.normalize('NFKC').toLowerCase()]));
export const resourceOptions = [
  { id: 'notes', label: 'With notes' },
  { id: 'video', label: 'With recording' },
  { id: 'slides', label: 'With slide download' },
  { id: 'transcript', label: 'With transcript' },
  { id: 'screenshots', label: 'With screenshots' },
  { id: 'catalog', label: 'Not recorded' },
];

export function filterLibrary(params: URLSearchParams) {
  const q = (params.get('q') ?? '').trim().slice(0, 200);
  const topic = [...topics, 'Uncategorized'].find((name) => topicId(name) === params.get('topic')) ?? '';
  const kind = kinds.includes(params.get('type') ?? '') ? params.get('type')! : '';
  const resource = resourceOptions.some((option) => option.id === params.get('resource')) ? params.get('resource')! : '';
  const duration = ['short', 'medium', 'long'].includes(params.get('duration') ?? '') ? params.get('duration')! : '';
  const level = levels.find((name) => levelId(name) === params.get('level')) ?? '';
  const audience = audiences.find((name) => topicId(name) === params.get('audience')) ?? '';
  const sort = ['title', 'duration'].includes(params.get('sort') ?? '') ? params.get('sort')! : 'code';
  const view = params.get('view') === 'list' ? 'list' : 'cards';
  const perPage = view === 'list' ? listPageSize : pageSize;
  const words = q.normalize('NFKC').toLowerCase().split(/\s+/).filter(Boolean);
  const matching = sessions.filter((session) =>
    words.every((word) => searchable.get(session.slug)!.includes(word))
    && (!topic || (topic === 'Uncategorized' ? !session.topics.length : session.topics.includes(topic)))
    && (!kind || session.kind === kind)
    && (!level || session.level === level)
    && (!audience || session.audiences.includes(audience))
    && (!duration || (session.duration !== null && (duration === 'short' ? session.duration <= 20 : duration === 'medium' ? session.duration > 20 && session.duration <= 45 : session.duration > 45)))
    && (!resource || (resource === 'notes' ? session.notesUrl : resource === 'video' ? session.videoUrl : resource === 'slides' ? session.slidesUrl : resource === 'transcript' ? session.transcriptUrl : resource === 'screenshots' ? session.gallery.length : !session.notesUrl && !session.videoUrl && !session.slidesUrl && !session.transcriptUrl && !session.gallery.length))
  );
  if (sort === 'title') matching.sort((a, b) => a.title.localeCompare(b.title));
  if (sort === 'duration') matching.sort((a, b) => (a.duration ?? Infinity) - (b.duration ?? Infinity));
  const pages = Math.max(1, Math.ceil(matching.length / perPage));
  const requestedPage = Number(params.get('page') ?? 1);
  const page = Number.isSafeInteger(requestedPage) ? Math.min(pages, Math.max(1, requestedPage)) : 1;
  const state = { q, topic: topic ? topicId(topic) : '', type: kind, resource, duration, level: levelId(level), audience: audience ? topicId(audience) : '', sort, view };
  const link = (changes: Record<string, string | number> = {}) => {
    const query = new URLSearchParams();
    for (const [key, value] of Object.entries({ ...state, ...changes })) {
      if (value !== '' && !(key === 'sort' && value === 'code') && !(key === 'view' && value === 'cards') && !(key === 'page' && value === 1)) query.set(key, String(value));
    }
    return `${conferencePath}${query.size ? `?${query}` : ''}`;
  };
  return { ...state, topicName: topic, matching, page, pages, perPage, link, visible: matching.slice((page - 1) * perPage, page * perPage) };
}
