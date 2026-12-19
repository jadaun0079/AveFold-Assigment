(() => {
  const root = document.documentElement;
  const toggle = document.getElementById('themeToggle');
  const themeIcon = toggle.querySelector('.theme-icon');
  const themeLabel = toggle.querySelector('.theme-label');
  const storedTheme = localStorage.getItem('jatin-theme');
  if (storedTheme === 'light' || storedTheme === 'dark') root.dataset.theme = storedTheme;

  function updateThemeControl() {
    const light = root.dataset.theme === 'light';
    themeLabel.textContent = light ? 'Dark mode' : 'Light mode';
    themeIcon.textContent = light ? '☾' : '☼';
    toggle.setAttribute('aria-label', `Switch to ${light ? 'dark' : 'light'} theme`);
    document.querySelector('meta[name="theme-color"]').content = light ? '#f3f3ef' : '#101114';
  }
  updateThemeControl();
  toggle.addEventListener('click', () => {
    root.dataset.theme = root.dataset.theme === 'light' ? 'dark' : 'light';
    localStorage.setItem('jatin-theme', root.dataset.theme);
    updateThemeControl();
  });

  const email = 'jatinpratapsingh1000@gmail.com';
  const copyButton = document.getElementById('copyEmail');
  const copyLabel = document.getElementById('copyLabel');
  const toast = document.getElementById('toast');
  let toastTimer;
  copyButton.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(email);
    } catch {
      const field = document.createElement('textarea');
      field.value = email;
      field.style.position = 'fixed';
      field.style.opacity = '0';
      document.body.append(field);
      field.select();
      document.execCommand('copy');
      field.remove();
    }
    copyLabel.textContent = 'Copied!';
    toast.classList.add('visible');
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => {
      toast.classList.remove('visible');
      copyLabel.textContent = 'Copy email';
    }, 2200);
  });
  document.getElementById('year').textContent = new Date().getFullYear();
})();
