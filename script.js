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
      '#menuToggle, #languageToggle, #themeToggle, #copyEmail, .filter-button, [data-project]'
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

window.addEventListener('hashchange', () => {
  if (window.location.hash) loadPortfolioApp();
});

if (window.location.hash) {
  loadPortfolioApp();
}
