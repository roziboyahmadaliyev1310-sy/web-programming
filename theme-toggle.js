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
  let positionFrame = null;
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

  function positionThemeToggle() {
    if (!button || !document.body) return;

    const size = 46;
    const gap = 14;
    const viewportWidth = window.innerWidth;
    const viewportHeight = window.innerHeight;
    const corners = [
      { name: 'top-right', top: gap, right: gap },
      { name: 'top-left', top: gap, left: gap },
      { name: 'bottom-right', bottom: gap, right: gap },
      { name: 'bottom-left', bottom: gap, left: gap },
    ];
    const textTargets = [...document.body.querySelectorAll(
      'a,button,input,select,textarea,h1,h2,h3,h4,h5,h6,p,li,label,span,strong,small,summary,dt,dd,blockquote,figcaption,td,th,legend,output,div,pre,code,[role="link"],[role="button"]',
    )].filter((element) => {
      if (element === button || button.contains(element) || !element.getClientRects().length) return false;
      const isInteractive = element.matches('a,button,input,select,textarea,[role="link"],[role="button"]');
      return isInteractive || (!element.children.length && element.textContent.trim().length > 0);
    });

    for (const corner of corners) {
      const left = corner.left === undefined ? viewportWidth - size - gap : gap;
      const top = corner.top === undefined ? viewportHeight - size - gap : gap;
      let score = 0;
      for (const element of textTargets) {
        const rect = element.getBoundingClientRect();
        const overlapWidth = Math.max(0, Math.min(left + size, rect.right) - Math.max(left, rect.left));
        const overlapHeight = Math.max(0, Math.min(top + size, rect.bottom) - Math.max(top, rect.top));
        if (!overlapWidth || !overlapHeight) continue;
        score += overlapWidth * overlapHeight;
        if (element.matches('a,button,input,select,textarea,[role="link"],[role="button"]')) score += 100000;
      }
      corner.score = score;
    }

    const preferredCorner = corners.find((corner) => corner.name === button.dataset.corner);
    const corner = [...corners].sort((first, second) => first.score - second.score)[0];
    const bestCorner = preferredCorner && preferredCorner.score === corner.score ? preferredCorner : corner;
    button.dataset.corner = bestCorner.name;
    button.style.setProperty('--theme-toggle-top', bestCorner.top === undefined ? 'auto' : `${bestCorner.top}px`);
    button.style.setProperty('--theme-toggle-right', bestCorner.right === undefined ? 'auto' : `${bestCorner.right}px`);
    button.style.setProperty('--theme-toggle-bottom', bestCorner.bottom === undefined ? 'auto' : `${bestCorner.bottom}px`);
    button.style.setProperty('--theme-toggle-left', bestCorner.left === undefined ? 'auto' : `${bestCorner.left}px`);
  }

  function scheduleTogglePosition() {
    if (positionFrame !== null) return;
    positionFrame = window.requestAnimationFrame(() => {
      positionFrame = null;
      positionThemeToggle();
    });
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
    positionThemeToggle();
    window.addEventListener('scroll', scheduleTogglePosition, { capture: true, passive: true });
    window.addEventListener('resize', scheduleTogglePosition, { passive: true });
    if (window.MutationObserver) {
      const observer = new window.MutationObserver((records) => {
        if (records.some((record) => record.target !== button && !button.contains(record.target))) {
          scheduleTogglePosition();
        }
      });
      observer.observe(document.body, { subtree: true, childList: true, characterData: true });
    }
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
