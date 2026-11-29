(() => {
  const dialog = document.querySelector('#bibtex-dialog');
  if (!dialog || typeof dialog.showModal !== 'function') return;

  const title = dialog.querySelector('.bibtex-paper-title');
  const preview = dialog.querySelector('.bibtex-preview');
  const copy = dialog.querySelector('.bibtex-copy');
  const download = dialog.querySelector('.bibtex-download');
  const feedback = dialog.querySelector('.bibtex-feedback');
  let request;

  document.querySelectorAll('[data-bibtex-title]').forEach(link => {
    link.setAttribute('aria-haspopup', 'dialog');
    link.addEventListener('click', async event => {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();

      request?.abort();
      request = new AbortController();
      const { signal } = request;
      title.textContent = link.dataset.bibtexTitle;
      download.href = link.href;
      preview.textContent = '';
      preview.hidden = true;
      copy.disabled = true;
      feedback.textContent = 'Loading citation…';
      dialog.showModal();

      try {
        const response = await fetch(link.href, { signal });
        if (!response.ok) throw new Error('Citation unavailable');
        const citation = await response.text();
        if (signal.aborted || !dialog.open) return;
        preview.textContent = citation;
        preview.hidden = false;
        preview.scrollTop = 0;
        preview.scrollLeft = 0;
        copy.disabled = false;
        feedback.textContent = '';
      } catch {
        if (!signal.aborted && dialog.open) {
          feedback.textContent = 'Could not load the preview. Try downloading the citation.';
        }
      }
    });
  });

  dialog.addEventListener('close', () => {
    if (!dialog.open) request?.abort();
  });

  copy.addEventListener('click', async () => {
    const { signal } = request;
    try {
      await navigator.clipboard.writeText(preview.textContent);
      if (!signal.aborted && dialog.open) feedback.textContent = 'Copied to clipboard.';
    } catch {
      if (signal.aborted || !dialog.open) return;
      preview.focus();
      const range = document.createRange();
      range.selectNodeContents(preview);
      const selection = window.getSelection();
      selection.removeAllRanges();
      selection.addRange(range);
      feedback.textContent = 'Citation selected. Press Ctrl+C or ⌘+C to copy.';
    }
  });
})();
