(() => {
  const storageKey = 'theme';
  let theme = null;
  let legacyTheme = null;

  try {
    theme = localStorage.getItem(storageKey);
    if (theme !== 'light' && theme !== 'dark') {
      legacyTheme = localStorage.getItem('web-programming-theme') || localStorage.getItem('week7-theme');
    }
  } catch { /* Use the system preference when browser storage is unavailable. */ }

  if (theme !== 'light' && theme !== 'dark') theme = legacyTheme;
  if (theme !== 'light' && theme !== 'dark') {
    theme = window.matchMedia?.('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  }

  function applyTheme(nextTheme, persist = false) {
    theme = nextTheme;
    document.documentElement.dataset.theme = theme;
    document.body?.classList.toggle('dark', theme === 'dark');
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', theme === 'dark' ? '#08130E' : '#FFFFFF');

    if (button) {
      const icon = document.createElement('span');
      icon.setAttribute('aria-hidden', 'true');
      icon.textContent = theme === 'dark' ? '☀' : '☾';
      button.replaceChildren(icon);
      button.setAttribute('aria-label', `Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`);
      button.setAttribute('aria-pressed', String(theme === 'dark'));
    }

    if (persist) {
      try { localStorage.setItem(storageKey, theme); }
      catch { /* The current page theme still works when storage is unavailable. */ }
    }
  }

  let button = null;
  document.documentElement.dataset.theme = theme;
  if (legacyTheme === 'light' || legacyTheme === 'dark') {
    try { localStorage.setItem(storageKey, legacyTheme); } catch { /* Ignore unavailable storage. */ }
  } else if (!localStorageValueExists()) {
    try { localStorage.setItem(storageKey, theme); } catch { /* Ignore unavailable storage. */ }
  }

  function localStorageValueExists() {
    try {
      const stored = localStorage.getItem(storageKey);
      return stored === 'light' || stored === 'dark';
    } catch {
      return true;
    }
  }

  function mountToggle() {
    button = document.querySelector('button.theme-toggle');
    if (!button) {
      button = document.createElement('button');
      button.type = 'button';
      button.className = 'global-theme-toggle';
      document.body.prepend(button);
    } else {
      button.classList.add('global-theme-toggle');
      button.type = 'button';
    }

    applyTheme(theme);
    button.addEventListener('click', () => applyTheme(theme === 'dark' ? 'light' : 'dark', true));
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', mountToggle, { once: true });
  } else {
    mountToggle();
  }

  window.addEventListener('storage', (event) => {
    if (event.key === storageKey && (event.newValue === 'light' || event.newValue === 'dark')) {
      applyTheme(event.newValue);
    }
  });
})();
