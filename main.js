document.addEventListener('DOMContentLoaded', () => {
  const toggleBtn = document.getElementById('theme-toggle');
  const body = document.body;

  // Load saved theme or use system preference
  const savedTheme = localStorage.getItem('theme');
  const systemTheme = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  const initialTheme = savedTheme || systemTheme;

  // Set initial theme
  setTheme(initialTheme);

  toggleBtn.addEventListener('click', () => {
    const currentTheme = body.getAttribute('data-theme') || 'light';
    const nextTheme = currentTheme === 'light' ? 'dark' : 'light';
    setTheme(nextTheme);
  });

  function setTheme(theme) {
    if (theme === 'dark') {
      body.setAttribute('data-theme', 'dark');
      toggleBtn.textContent = 'Switch to Light Mode';
    } else {
      body.removeAttribute('data-theme');
      toggleBtn.textContent = 'Switch to Dark Mode';
    }
    localStorage.setItem('theme', theme);
  }
});
