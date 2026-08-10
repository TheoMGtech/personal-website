const state = {
  lang: localStorage.getItem('portfolio-lang') || 'pt',
  theme: localStorage.getItem('portfolio-theme') || 'dark',
  filter: 'all'
};

let translations;
let projects;
let dataPromise;

async function ensureData() {
  if (!dataPromise) {
    dataPromise = import('./data.js').then((module) => {
      translations = module.translations;
      projects = module.projects;
    });
  }

  return dataPromise;
}

const $ = (selector, scope = document) => scope.querySelector(selector);
const $$ = (selector, scope = document) => [...scope.querySelectorAll(selector)];
let projectsRendered = false;
const t = (key) => translations?.[state.lang]?.[key] || key;
let lastFocusedElement = null;
let renderedLang = 'pt';

function applyLanguage() {
  document.documentElement.lang = state.lang === 'pt' ? 'pt-BR' : 'en';
  if (state.lang !== renderedLang) {
    $$('[data-i18n]').forEach((el) => {
      const value = translations[state.lang][el.dataset.i18n];
      if (value) el.textContent = value;
    });
    renderedLang = state.lang;
  }
  $('#languageToggle').textContent = state.lang === 'pt' ? 'EN' : 'PT';
  document.title =
    state.lang === 'pt'
      ? 'Theo Martins | Software, Dados & IA'
      : 'Theo Martins | Software, Data & AI';
  $('#resumeLink').href = `curriculo.html?lang=${state.lang}`;
  if (projectsRendered) renderProjects();
}

function applyTheme() {
  if (document.documentElement.dataset.theme !== state.theme) {
    document.documentElement.dataset.theme = state.theme;
  }
  $('#themeIcon').textContent = state.theme === 'dark' ? '☼' : '☾';
}

async function renderProjects() {
  await ensureData();
  projectsRendered = true;
  const grid = $('#projectsGrid');
  const visible = projects.filter(
    (p) => state.filter === 'all' || p.category.includes(state.filter)
  );
  grid.innerHTML = visible
    .map((project, index) => {
      const actions = [
        `<button class="project-link" data-project="${project.id}">${t('project.case')} ↗</button>`,
        project.github
          ? `<a class="project-link" href="${project.github}" target="_blank" rel="noopener noreferrer">${t('project.github')} ↗</a>`
          : '',
        project.demo
          ? `<a class="project-link" href="${project.demo}" target="_blank" rel="noopener noreferrer">${t('project.demo')} ↗</a>`
          : ''
      ].join('');
      return `
      <article class="project-card ${project.featured ? 'featured' : ''} reveal visible" style="--project-accent:${project.accent}" data-index="${String(index + 1).padStart(2, '0')}" data-category="${project.category.join(' ')}">
        <div class="project-body">
          <div class="project-meta"><span>${project.year}</span><span class="project-status">${t(project.statusKey)}</span></div>
          <h3>${project.title[state.lang]}</h3>
          <p>${project.description[state.lang]}</p>
          <p class="project-impact">${project.impact[state.lang]}</p>
          <div class="tag-row">${project.tags.map((tag) => `<span>${tag}</span>`).join('')}</div>
          <div class="project-actions">${actions}</div>
        </div>
        <div class="project-visual" aria-hidden="true">
          <div class="project-code">
            <span class="code-accent">project</span> = {<br>
            &nbsp;&nbsp;problem: "complex",<br>
            &nbsp;&nbsp;approach: "systems thinking",<br>
            &nbsp;&nbsp;delivery: <span class="code-accent">"working software"</span><br>
            }
          </div>
        </div>
      </article>`;
    })
    .join('');

  $$('[data-project]').forEach((btn) =>
    btn.addEventListener('click', () => openProject(btn.dataset.project))
  );
}

function initProjectRendering() {
  const section = $('#projetos');

  if (!('IntersectionObserver' in window) || window.location.hash === '#projetos') {
    renderProjects();
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      if (entries.some((entry) => entry.isIntersecting)) {
        renderProjects();
        observer.disconnect();
      }
    },
    { rootMargin: '420px 0px' }
  );

  observer.observe(section);
}

function openProject(id) {
  const project = projects.find((p) => p.id === id);
  if (!project) return;
  lastFocusedElement = document.activeElement;
  const projectLinks = [
    project.github
      ? `<a class="button button-secondary" href="${project.github}" target="_blank" rel="noopener noreferrer">GitHub ↗</a>`
      : '',
    project.demo
      ? `<a class="button button-primary" href="${project.demo}" target="_blank" rel="noopener noreferrer">${t('project.demo')} ↗</a>`
      : ''
  ].join('');

  $('#modalContent').innerHTML = `
    <div class="modal-inner">
      <article class="modal-hero">
        <p class="eyebrow">CASE STUDY • ${project.year}</p>
        <h2 id="modalTitle">${project.title[state.lang]}</h2>
        <p class="modal-summary">${project.description[state.lang]}</p>
        <div class="tag-row">${project.tags.map((tag) => `<span>${tag}</span>`).join('')}</div>
        ${projectLinks ? `<div class="project-actions modal-actions">${projectLinks}</div>` : ''}
      </article>
      <div class="modal-sections">
        <section class="modal-section"><h3>${t('modal.challenge')}</h3><p>${project.challenge[state.lang]}</p></section>
        <section class="modal-section"><h3>${t('modal.solution')}</h3><p>${project.solution[state.lang]}</p></section>
        <section class="modal-section"><h3>${t('modal.impact')}</h3><p>${project.learning[state.lang]}</p><p class="modal-impact">${project.impact[state.lang]}</p></section>
      </div>
    </div>`;
  $('#projectModal').showModal();
  document.body.style.overflow = 'hidden';
  $('#modalClose').focus();
}

function closeModal() {
  $('#projectModal').close();
  document.body.style.overflow = '';
  lastFocusedElement?.focus?.();
  lastFocusedElement = null;
}

function showToast(message) {
  const toast = $('#toast');
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(showToast.timer);
  showToast.timer = setTimeout(() => toast.classList.remove('show'), 2300);
}

function initReveal() {
  document.documentElement.classList.add('reveal-ready');

  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    $$('.reveal').forEach((el) => el.classList.add('visible'));
    return;
  }
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );
  $$('.reveal').forEach((el) => observer.observe(el));
  window.setTimeout(() => {
    $$('.reveal:not(.visible)').forEach((el) => el.classList.add('visible'));
  }, 1200);
}

function initSectionObserver() {
  const sections = $$('main section[id]');
  const navLinks = $$('#mainNav a');
  const sectionObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          navLinks.forEach((link) =>
            link.classList.toggle('active', link.getAttribute('href') === `#${entry.target.id}`)
          );
        }
      });
    },
    { rootMargin: '-35% 0px -55% 0px' }
  );
  sections.forEach((section) => sectionObserver.observe(section));
}

function scheduleDeferredEnhancements() {
  let initialized = false;
  const events = ['wheel', 'scroll', 'pointerdown', 'keydown', 'touchstart'];

  const initEnhancements = () => {
    if (initialized) return;
    initialized = true;
    events.forEach((eventName) => window.removeEventListener(eventName, initEnhancements));
    initProjectRendering();
    initSectionObserver();
    initReveal();
  };

  events.forEach((eventName) =>
    window.addEventListener(eventName, initEnhancements, { passive: true, once: true })
  );

  if (window.scrollY > 0 || window.location.hash) initEnhancements();
}

function scrollToCurrentHash() {
  if (!window.location.hash) return;

  const target = document.getElementById(decodeURIComponent(window.location.hash.slice(1)));
  if (!target) return;

  const headerOffset = $('.site-header')?.offsetHeight || 0;
  const top = Math.max(0, target.getBoundingClientRect().top + window.scrollY - headerOffset - 12);
  const previousScrollBehavior = document.documentElement.style.scrollBehavior;
  document.documentElement.style.scrollBehavior = 'auto';
  window.scrollTo(0, top);
  document.documentElement.style.scrollBehavior = previousScrollBehavior;
}

function init() {
  if (state.theme !== 'dark') applyTheme();
  if (state.lang !== 'pt') ensureData().then(applyLanguage);

  const currentYear = String(new Date().getFullYear());
  if ($('#currentYear').textContent !== currentYear) {
    $('#currentYear').textContent = currentYear;
  }

  $('#languageToggle').addEventListener('click', async () => {
    await ensureData();
    state.lang = state.lang === 'pt' ? 'en' : 'pt';
    localStorage.setItem('portfolio-lang', state.lang);
    applyLanguage();
  });

  $('#themeToggle').addEventListener('click', () => {
    state.theme = state.theme === 'dark' ? 'light' : 'dark';
    localStorage.setItem('portfolio-theme', state.theme);
    applyTheme();
  });

  const menuToggle = $('#menuToggle');
  const nav = $('#mainNav');
  const closeMenu = () => {
    nav.classList.remove('open');
    menuToggle.setAttribute('aria-expanded', 'false');
    document.body.classList.remove('menu-open');
  };
  menuToggle.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    menuToggle.setAttribute('aria-expanded', String(open));
    document.body.classList.toggle('menu-open', open);
  });
  $$('#mainNav a').forEach((link) =>
    link.addEventListener('click', () => {
      closeMenu();
    })
  );

  $$('.filter-button').forEach((button) =>
    button.addEventListener('click', async () => {
      await ensureData();
      $$('.filter-button').forEach((b) => b.classList.remove('active'));
      button.classList.add('active');
      state.filter = button.dataset.filter;
      renderProjects();
    })
  );

  $('#modalClose').addEventListener('click', closeModal);
  $('#projectModal').addEventListener('click', (event) => {
    if (event.target === $('#projectModal')) closeModal();
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && $('#projectModal').open) closeModal();
    if (event.key === 'Escape' && nav.classList.contains('open')) closeMenu();
  });

  $('#copyEmail').addEventListener('click', async () => {
    const email = $('#copyEmail').dataset.email;
    try {
      await navigator.clipboard.writeText(email);
    } catch {
      const area = document.createElement('textarea');
      area.value = email;
      document.body.appendChild(area);
      area.select();
      document.execCommand('copy');
      area.remove();
    }
    showToast(t('toast.copied'));
  });

  const header = $('.site-header');
  const backToTop = $('#backToTop');
  window.addEventListener(
    'scroll',
    () => {
      header.classList.toggle('scrolled', window.scrollY > 20);
      backToTop.classList.toggle('visible', window.scrollY > 700);
    },
    { passive: true }
  );
  backToTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

  scheduleDeferredEnhancements();
  if (window.location.hash) {
    window.requestAnimationFrame(scrollToCurrentHash);
    window.setTimeout(scrollToCurrentHash, 250);
  }
}

let initialized = false;

export function initPortfolio() {
  if (initialized) return;
  initialized = true;
  init();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initPortfolio);
} else {
  initPortfolio();
}
