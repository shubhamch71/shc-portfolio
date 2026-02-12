export function getTheme(): 'dark' | 'light' {
  if (typeof document === 'undefined') return 'dark';
  return (document.documentElement.dataset.theme as 'dark' | 'light') || 'dark';
}

export function setTheme(theme: 'dark' | 'light') {
  document.documentElement.dataset.theme = theme;
  localStorage.setItem('theme', theme);
}

export function toggleTheme() {
  const current = getTheme();
  setTheme(current === 'dark' ? 'light' : 'dark');
}
