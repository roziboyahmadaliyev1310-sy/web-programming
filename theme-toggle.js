(() => {
  const key = 'web-programming-theme';
  const saved = localStorage.getItem(key);
  const initial = saved === 'dark' ? 'dark' : 'light';
  document.documentElement.dataset.theme = initial;

  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'global-theme-toggle';
  button.setAttribute('aria-label', 'Switch to dark mode');

  const update = (theme) => {
    document.documentElement.dataset.theme = theme;
    button.textContent = theme === 'dark' ? '☀️ Light mode' : '🌙 Dark mode';
    button.setAttribute('aria-label', `Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`);
    button.setAttribute('aria-pressed', String(theme === 'dark'));
    localStorage.setItem(key, theme);
  };

  update(initial);
  button.addEventListener('click', () => {
    update(document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark');
  });
  document.addEventListener('DOMContentLoaded', () => document.body.append(button));
})();
