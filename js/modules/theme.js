/**
 * theme.js — Light/Dark Theme Controller
 * Handles setting, checking, and storing light/dark theme preference in localStorage.
 */

export function initTheme() {
  const themeToggleBtn = document.getElementById('theme-toggle');
  if (!themeToggleBtn) return;

  const themeIcon = themeToggleBtn.querySelector('i');

  // Check saved theme or system preference
  const savedTheme = localStorage.getItem('theme');
  const userPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  
  // Default to dark theme if not set, as per Vercel/Linear vision
  let currentTheme = savedTheme || (userPrefersDark ? 'dark' : 'dark');

  // Apply theme to document
  setTheme(currentTheme);

  // Add click listener
  themeToggleBtn.addEventListener('click', () => {
    const nextTheme = document.documentElement.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
    setTheme(nextTheme);
  });

  function setTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);

    // Update Toggle Icon class
    if (themeIcon) {
      if (theme === 'light') {
        themeIcon.className = 'fa-solid fa-moon';
        themeToggleBtn.setAttribute('aria-label', 'Switch to dark theme');
      } else {
        themeIcon.className = 'fa-solid fa-sun';
        themeToggleBtn.setAttribute('aria-label', 'Switch to light theme');
      }
    }

    // Dispatch theme change event for modular reactions (like particle update)
    window.dispatchEvent(new CustomEvent('themechanged', { detail: { theme } }));
  }
}
