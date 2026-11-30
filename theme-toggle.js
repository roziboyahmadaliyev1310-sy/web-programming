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

  let switchTimer = null;

  function applyTheme(nextTheme, persist = false, animate = false) {
    if (animate && !window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
      const root = document.documentElement;
      root.classList.add('theme-switching');
      window.clearTimeout(switchTimer);
      switchTimer = window.setTimeout(() => root.classList.remove('theme-switching'), 300);
    }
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

  // Keep the fixed toggle clear of text and links: when content would run under the
  // button, reserve just enough room on the right edge of the page for it.
  const toggleClearance = 6;

  function contentRightEdge() {
    const viewportWidth = document.documentElement.clientWidth;
    let rightEdge = 0;
    const include = (rect) => {
      if (rect.width && rect.height && rect.left < viewportWidth) rightEdge = Math.max(rightEdge, Math.min(rect.right, viewportWidth));
    };
    const range = document.createRange();
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    for (let node = walker.nextNode(); node; node = walker.nextNode()) {
      const parent = node.parentElement;
      if (!parent || !node.textContent.trim() || button.contains(parent)) continue;
      range.selectNodeContents(node);
      for (const rect of range.getClientRects()) include(rect);
    }
    for (const control of document.body.querySelectorAll('a,button,input,select,textarea,[role="button"],[role="link"]')) {
      if (control === button || !control.getClientRects().length) continue;
      if (getComputedStyle(control).visibility === 'hidden') continue;
      include(control.getBoundingClientRect());
    }
    return rightEdge;
  }

  function reserveToggleSpace() {
    if (!button || !document.body) return;
    const root = document.documentElement;
    root.style.removeProperty('padding-right');
    const slotLeft = button.getBoundingClientRect().left - toggleClearance;
    const fullSlot = Math.ceil(root.clientWidth - slotLeft);
    let gutter = Math.ceil(contentRightEdge() - slotLeft);
    if (gutter <= 0) return;
    root.style.setProperty('padding-right', `${Math.min(gutter, fullSlot)}px`);
    // Layouts that do not shrink evenly get the full slot width.
    if (gutter < fullSlot && contentRightEdge() > slotLeft) root.style.setProperty('padding-right', `${fullSlot}px`);
  }

  let reserveTimer = null;
  function scheduleReserveToggleSpace() {
    window.clearTimeout(reserveTimer);
    reserveTimer = window.setTimeout(reserveToggleSpace, 120);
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
    // The button stays in the top-right corner; reserve room for it once the page
    // has laid out, and again on resize or when the page renders new content.
    reserveToggleSpace();
    window.addEventListener('load', reserveToggleSpace, { once: true });
    window.addEventListener('resize', scheduleReserveToggleSpace, { passive: true });
    if (window.MutationObserver) {
      new window.MutationObserver((records) => {
        if (records.some((record) => !button.contains(record.target))) scheduleReserveToggleSpace();
      }).observe(document.body, { subtree: true, childList: true, characterData: true });
    }
    button.addEventListener('click', () => applyTheme(theme === 'dark' ? 'light' : 'dark', true, true));
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', mountToggle, { once: true });
  } else {
    mountToggle();
  }

  window.addEventListener('storage', (event) => {
    if (event.key === storageKey && (event.newValue === 'light' || event.newValue === 'dark')) {
      applyTheme(event.newValue, false, true);
    }
  });
})();
