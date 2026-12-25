(function () {
  var theme = null;
  try {
    theme = window.localStorage.getItem('aditya-portfolio-theme');
  } catch (error) {
    // Storage may be unavailable in restricted browsing contexts.
  }
  if (theme !== 'light' && theme !== 'dark') {
    theme = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches
      ? 'dark'
      : 'light';
  }
  document.documentElement.setAttribute('data-theme', theme);
  document.documentElement.style.colorScheme = theme;
})();
