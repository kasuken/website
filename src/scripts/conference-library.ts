const search = document.querySelector<HTMLInputElement>('#session-search');
const kind = document.querySelector<HTMLSelectElement>('#session-kind');
const sort = document.querySelector<HTMLSelectElement>('#session-sort');
const grid = document.querySelector<HTMLElement>('[data-session-grid]');
const count = document.querySelector<HTMLElement>('[data-session-count]');
const empty = document.querySelector<HTMLElement>('[data-session-empty]');
const cards = Array.from(document.querySelectorAll<HTMLElement>('[data-session]'));
const topicButtons = Array.from(document.querySelectorAll<HTMLButtonElement>('[data-topic]'));
const resets = Array.from(document.querySelectorAll<HTMLButtonElement>('[data-reset]'));

if (search && kind && sort && grid && count && empty) {
  let activeTopic = '';
  const readUrl = () => {
    const params = new URLSearchParams(location.search);
    search.value = params.get('q') ?? '';
    kind.value = ['Keynote', 'Session'].includes(params.get('type') ?? '') ? params.get('type')! : '';
    sort.value = ['title', 'duration'].includes(params.get('sort') ?? '') ? params.get('sort')! : 'number';
    activeTopic = topicButtons.some((button) => button.dataset.topic === params.get('topic')) ? params.get('topic')! : '';
  };
  const update = (writeUrl = true) => {
    const query = search.value.trim().toLowerCase();
    const words = query.split(/\s+/).filter(Boolean);
    const filtered = Boolean(query || kind.value || activeTopic);
    let visible = 0;
    const ordered = [...cards].sort((a, b) => {
      if (sort.value === 'title') return (a.dataset.title ?? '').localeCompare(b.dataset.title ?? '');
      const field = sort.value === 'duration' ? 'duration' : 'number';
      return Number(a.dataset[field]) - Number(b.dataset[field]);
    });
    for (const card of ordered) {
      const matches = words.every((word) => card.dataset.search?.includes(word))
        && (!kind.value || card.dataset.kind === kind.value)
        && (!activeTopic || card.dataset.topics?.split(' ').includes(activeTopic));
      card.hidden = !matches;
      if (matches) visible++;
      grid.append(card);
    }
    const topicName = topicButtons.find((button) => button.dataset.topic === activeTopic)?.querySelector('span')?.textContent;
    count.textContent = `${visible} of ${cards.length} sessions${topicName ? ` · ${topicName}` : ''}`;
    empty.hidden = visible > 0;
    resets[0].hidden = !filtered;
    for (const button of topicButtons) button.setAttribute('aria-pressed', String(button.dataset.topic === activeTopic));
    if (writeUrl) {
      const url = new URL(location.href);
      url.searchParams.delete('q');
      url.searchParams.delete('type');
      url.searchParams.delete('topic');
      url.searchParams.delete('sort');
      if (query) url.searchParams.set('q', search.value.trim());
      if (kind.value) url.searchParams.set('type', kind.value);
      if (activeTopic) url.searchParams.set('topic', activeTopic);
      if (sort.value !== 'number') url.searchParams.set('sort', sort.value);
      history.replaceState(null, '', url);
    }
  };
  document.querySelectorAll<HTMLElement>('[data-session-controls], [data-topic-controls]').forEach((control) => { control.hidden = false; });
  readUrl();
  update(false);
  search.addEventListener('input', () => update());
  kind.addEventListener('change', () => update());
  sort.addEventListener('change', () => update());
  search.form?.addEventListener('submit', (event) => event.preventDefault());
  topicButtons.forEach((button) => button.addEventListener('click', () => {
    activeTopic = activeTopic === button.dataset.topic ? '' : button.dataset.topic ?? '';
    update();
  }));
  resets.forEach((button) => button.addEventListener('click', () => {
    search.value = '';
    kind.value = '';
    sort.value = 'number';
    activeTopic = '';
    update();
    search.focus();
  }));
  window.addEventListener('popstate', () => { readUrl(); update(false); });
  window.addEventListener('pageshow', () => { readUrl(); update(false); });
  document.addEventListener('keydown', (event) => {
    const target = event.target;
    if (event.key === '/' && !event.ctrlKey && !event.metaKey && !event.altKey
      && !(target instanceof HTMLElement && (target.matches('input, textarea, select') || target.isContentEditable))) {
      event.preventDefault();
      search.focus();
    }
  });
}
