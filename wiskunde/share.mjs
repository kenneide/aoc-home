export function sharedQuestion() {
  return new URL(location.href).searchParams.get('q');
}

export function renderShare(question, lang) {
  const url = new URL(location.href);
  url.searchParams.set('q', question);
  if (url.href !== location.href) history.replaceState(history.state, '', url);
  const button = document.getElementById('share-question');
  const status = document.getElementById('share-status');
  const link = document.getElementById('share-link');
  const nl = lang === 'nl';
  button.textContent = nl ? 'Deel opgave' : 'Share question';
  link.setAttribute('aria-label', nl ? 'Link naar de opgave' : 'Question link');
  status.textContent = '';
  link.hidden = true;
  button.onclick = async () => {
    try {
      await navigator.clipboard.writeText(url.href);
      if (location.href === url.href) status.textContent = nl ? 'Link gekopieerd.' : 'Link copied.';
    } catch {
      if (location.href !== url.href) return;
      link.value = url.href;
      link.hidden = false;
      link.focus();
      link.select();
      status.textContent = nl ? 'Kopieer de link om deze opgave te delen.' : 'Copy the link to share this question.';
    }
  };
}
