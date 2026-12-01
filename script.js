let portfolioAppPromise;
let portfolioAppReady = false;
let replayingClick = false;

function loadPortfolioApp() {
  if (!portfolioAppPromise) {
    portfolioAppPromise = import('./app.js').then(() => {
      portfolioAppReady = true;
    });
  }

  return portfolioAppPromise;
}

function replayClick(target) {
  loadPortfolioApp().then(() => {
    replayingClick = true;
    target.click();
    replayingClick = false;
  });
}

document.addEventListener(
  'click',
  (event) => {
    if (portfolioAppReady || replayingClick) return;

    const target = event.target.closest(
      '#menuToggle, #languageToggle, #themeToggle, #copyEmail, #marqueeToggle, .filter-button, .carousel-button, [data-project], [data-case]'
    );
    if (!target) return;

    event.preventDefault();
    event.stopPropagation();
    replayClick(target);
  },
  true
);

['wheel', 'scroll', 'keydown', 'touchstart'].forEach((eventName) => {
  window.addEventListener(eventName, loadPortfolioApp, { passive: true, once: true });
});

function loadWhenIdle() {
  if ('requestIdleCallback' in window) {
    window.requestIdleCallback(loadPortfolioApp, { timeout: 1600 });
    return;
  }

  window.setTimeout(loadPortfolioApp, 900);
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', loadWhenIdle, { once: true });
} else {
  loadWhenIdle();
}

window.addEventListener('hashchange', () => {
  if (window.location.hash) loadPortfolioApp();
});

if (window.location.hash || document.documentElement.classList.contains('i18n-pending')) {
  loadPortfolioApp();
}
