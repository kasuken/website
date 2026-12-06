const search = document.querySelector<HTMLInputElement>('#session-search');
const form = search?.form;
if (search && form) {
  form.addEventListener('submit', () => {
    for (const control of Array.from(form.elements)) {
      if ((control instanceof HTMLInputElement || control instanceof HTMLSelectElement) && !control.value) control.disabled = true;
    }
  });
  window.addEventListener('pageshow', () => {
    for (const control of Array.from(form.elements)) {
      if (control instanceof HTMLInputElement || control instanceof HTMLSelectElement) control.disabled = false;
    }
  });
  document.addEventListener('keydown', (event) => {
    const target = event.target;
    if (event.key === '/' && !event.ctrlKey && !event.metaKey && !event.altKey
      && !(target instanceof HTMLElement && (target.matches('input, textarea, select') || target.isContentEditable))) {
      event.preventDefault();
      search.focus();
    }
  });
}
