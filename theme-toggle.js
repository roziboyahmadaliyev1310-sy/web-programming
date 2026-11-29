(() => {
  const key = 'theme';
  let saved = null;
  let legacy = null;
  try {
    saved = localStorage.getItem(key);
    if (saved !== 'dark' && saved !== 'light') {
      legacy = localStorage.getItem('web-programming-theme') || localStorage.getItem('week7-theme');
    }
  } catch { /* Keep the theme usable when storage is unavailable. */ }
  if (saved !== 'dark' && saved !== 'light') saved = legacy;
  const initial = saved === 'dark' ? 'dark' : 'light';
  document.documentElement.dataset.theme = initial;

  const existingToggle = document.querySelector('.theme-toggle');
  const button = existingToggle || document.createElement('button');
  if (!existingToggle) {
    button.type = 'button';
    button.className = 'global-theme-toggle';
  }

  const apply = (theme, persist = false) => {
    document.documentElement.dataset.theme = theme;
    document.body?.classList.toggle('dark', theme === 'dark');
    button.textContent = existingToggle
      ? (theme === 'dark' ? '☀️ Light' : '🌙 Dark')
      : (theme === 'dark' ? '☀️ Light mode' : '🌙 Dark mode');
    button.setAttribute('aria-label', `Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`);
    button.setAttribute('aria-pressed', String(theme === 'dark'));
    if (persist) {
      try { localStorage.setItem(key, theme); } catch { /* The theme still works for this page. */ }
    }
  };

  apply(initial);
  if (legacy && (legacy === 'dark' || legacy === 'light')) {
    try { localStorage.setItem(key, legacy); } catch { /* Ignore unavailable storage. */ }
  }
  button.addEventListener('click', () => {
    apply(document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark', true);
  });
  window.addEventListener('storage', (event) => {
    if (event.key === key && (event.newValue === 'light' || event.newValue === 'dark')) apply(event.newValue);
  });
  if (!existingToggle) {
    if (document.body) document.body.append(button);
    else document.addEventListener('DOMContentLoaded', () => document.body.append(button), { once: true });
  }
})();
