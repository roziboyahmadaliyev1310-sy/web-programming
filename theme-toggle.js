(() => {
  const key = 'theme';
  let saved = null;
  try { saved = localStorage.getItem(key); } catch { /* Keep the theme usable when storage is unavailable. */ }
  const initial = saved === 'dark' ? 'dark' : 'light';
  document.documentElement.dataset.theme = initial;

  const existingToggle = document.querySelector('.theme-toggle');
  const button = existingToggle || document.createElement('button');
  if (!existingToggle) {
    button.type = 'button';
    button.className = 'global-theme-toggle';
  }

  const update = (theme) => {
    document.documentElement.dataset.theme = theme;
    document.body?.classList.toggle('dark', theme === 'dark');
    button.textContent = theme === 'dark' ? '☀️ Light mode' : '🌙 Dark mode';
    button.setAttribute('aria-label', `Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`);
    button.setAttribute('aria-pressed', String(theme === 'dark'));
    try { localStorage.setItem(key, theme); } catch { /* The theme still works for this page. */ }
  };

  update(initial);
  button.addEventListener('click', () => {
    update(document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark');
  });
  if (!existingToggle) {
    if (document.body) document.body.append(button);
    else document.addEventListener('DOMContentLoaded', () => document.body.append(button), { once: true });
  }
})();
