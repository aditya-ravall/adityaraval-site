(function () {
  'use strict';

  var root = document.documentElement;
  var toggle = document.getElementById('theme-toggle');
  var themeColor = document.querySelector('meta[name="theme-color"]');
  var storageKey = 'aditya-portfolio-theme';

  function applyTheme(theme, savePreference) {
    var nextTheme = theme === 'dark' ? 'dark' : 'light';
    var isDark = nextTheme === 'dark';

    root.setAttribute('data-theme', nextTheme);
    root.style.colorScheme = nextTheme;

    if (toggle) {
      var nextLabel = isDark ? 'Switch to light mode' : 'Switch to dark mode';
      toggle.setAttribute('aria-label', nextLabel);
      toggle.setAttribute('title', nextLabel);
      toggle.setAttribute('aria-pressed', String(isDark));
    }

    if (themeColor) {
      themeColor.setAttribute('content', isDark ? '#0D1519' : '#F5F7F6');
    }

    if (savePreference) {
      try {
        window.localStorage.setItem(storageKey, nextTheme);
      } catch (error) {
        // The current page still switches themes when storage is unavailable.
      }
    }
  }

  if (toggle) {
    toggle.addEventListener('click', function () {
      var current = root.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
      applyTheme(current === 'dark' ? 'light' : 'dark', true);
    });
  }

  applyTheme(root.getAttribute('data-theme') || 'light', false);
})();
