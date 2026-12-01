const LANGUAGES = ['en', 'pt'];

function storageGet(key) {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
}

function storageSet(key, value) {
  try {
    localStorage.setItem(key, value);
  } catch {
    // Storage can be unavailable (private mode, blocked cookies); the choice lasts for this visit.
  }
}

function initialLanguage() {
  const param = new URLSearchParams(window.location.search).get('lang');
  if (LANGUAGES.includes(param)) return param;
  const stored = storageGet('portfolio-lang');
  return LANGUAGES.includes(stored) ? stored : 'en';
}

const state = {
  lang: initialLanguage(),
  theme: storageGet('portfolio-theme') === 'light' ? 'light' : 'dark',
  filter: 'all'
};

let translations;
let projects;
let dataPromise;
let aiCases;
let casesPromise;

function ensureData() {
  if (!dataPromise) {
    dataPromise = import('./data.js').then((module) => {
      translations = module.translations;
      projects = module.projects;
    });
  }

  return dataPromise;
}

function ensureCases() {
  if (!casesPromise) {
    casesPromise = Promise.all([ensureData(), import('./ai-cases.js')]).then(([, module]) => {
      aiCases = module.aiCases;
    });
  }

  return casesPromise;
}

const $ = (selector, scope = document) => scope.querySelector(selector);
const $$ = (selector, scope = document) => [...scope.querySelectorAll(selector)];
const t = (key) => translations?.[state.lang]?.[key] ?? translations?.en?.[key] ?? key;
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
const escapeHtml = (value) =>
  String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

let projectsRendered = false;
let renderedLang = 'en';
let lastFocusedElement = null;
let openCaseId = null;
const carousels = [];

function updateLanguageUrl() {
  const url = new URL(window.location.href);
  if (state.lang === 'en') url.searchParams.delete('lang');
  else url.searchParams.set('lang', state.lang);
  window.history.replaceState(window.history.state, '', url);
}

function applyLanguage() {
  const root = document.documentElement;
  root.lang = state.lang === 'pt' ? 'pt-BR' : 'en';

  if (state.lang !== renderedLang && translations) {
    $$('[data-i18n]').forEach((el) => {
      const value = translations[state.lang][el.dataset.i18n];
      if (value) el.textContent = value;
    });
    $$('[data-i18n-aria]').forEach((el) => {
      const value = translations[state.lang][el.dataset.i18nAria];
      if (value) el.setAttribute('aria-label', value);
    });
    $$('[data-i18n-alt]').forEach((el) => {
      const value = translations[state.lang][el.dataset.i18nAlt];
      if (value) el.setAttribute('alt', value);
    });
    document.title = t('meta.title');
    $('meta[name="description"]')?.setAttribute('content', t('meta.description'));
    renderedLang = state.lang;
    updateMarqueeLabel();
    carousels.forEach((carousel) => carousel.relabel());
    if (projectsRendered) renderProjects();
    if (openCaseId && aiCases && $('#projectModal').open) renderCase(openCaseId);
  }

  const toggle = $('#languageToggle');
  toggle.textContent = state.lang === 'pt' ? 'EN' : 'PT';
  toggle.lang = state.lang === 'pt' ? 'en' : 'pt-BR';
  $('#resumeLink').href = `curriculo.html?lang=${state.lang}`;
  root.classList.remove('i18n-pending');
}

function applyTheme() {
  document.documentElement.dataset.theme = state.theme;
  $('#themeIcon').textContent = state.theme === 'dark' ? '☼' : '☾';
}

function formatNumber(value) {
  return value.toLocaleString(state.lang === 'pt' ? 'pt-BR' : 'en-US', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  });
}

function chartSummary(bars) {
  return bars.items
    .map((item) => `${item.label[state.lang]}: ${formatNumber(item.value)} ${bars.unit}`)
    .join(', ');
}

function renderChart(bars) {
  const max = Math.max(...bars.items.map((item) => item.value));
  const rows = bars.items
    .map(
      (item) => `
        <div class="chart-row">
          <span class="chart-name">${escapeHtml(item.label[state.lang])}</span>
          <span class="chart-bar" style="--value:${((item.value / max) * 100).toFixed(1)}%"></span>
          <strong class="chart-value">${formatNumber(item.value)} ${escapeHtml(bars.unit)}</strong>
        </div>`
    )
    .join('');
  return `<div class="project-chart"><p class="chart-label">${escapeHtml(bars.label[state.lang])}</p>${rows}</div>`;
}

function renderVisual(project) {
  const visual = project.visual ?? {};

  if (visual.bars) {
    return `<div class="project-visual has-chart" role="img" aria-label="${escapeHtml(
      `${visual.bars.label[state.lang]}. ${chartSummary(visual.bars)}`
    )}">${renderChart(visual.bars)}</div>`;
  }

  if (visual.image) {
    const fit = visual.fit === 'contain' ? ' is-logo' : '';
    return `<div class="project-visual has-image${fit}" aria-hidden="true"><img src="${visual.image}" alt="" loading="lazy" decoding="async" /></div>`;
  }

  const lines = (visual.spec ?? [])
    .map(
      ([key, value]) =>
        `&nbsp;&nbsp;${escapeHtml(key)}: <span class="code-string">"${escapeHtml(value)}"</span>,<br>`
    )
    .join('');
  return `
    <div class="project-visual" aria-hidden="true">
      <div class="project-code"><span class="code-accent">${escapeHtml(project.id)}</span> = {<br>${lines}}</div>
    </div>`;
}

function projectLinks(project, linkClass) {
  return [
    project.github
      ? `<a class="${linkClass}" href="${project.github}" target="_blank" rel="noopener noreferrer">${t('project.github')} <span aria-hidden="true">↗</span></a>`
      : '',
    project.demo
      ? `<a class="${linkClass}" href="${project.demo}" target="_blank" rel="noopener noreferrer">${t('project.demo')} <span aria-hidden="true">↗</span></a>`
      : ''
  ].join('');
}

async function renderProjects() {
  await ensureData();
  projectsRendered = true;
  const grid = $('#projectsGrid');
  const visible = projects.filter(
    (project) => state.filter === 'all' || project.category.includes(state.filter)
  );

  grid.innerHTML = visible
    .map((project, index) => {
      const privateNote = project.private
        ? `<span class="project-private">${t('project.private')}</span>`
        : '';
      return `
      <article class="project-card ${project.featured ? 'featured' : ''}" style="--project-accent:${project.accent}" data-index="${String(index + 1).padStart(2, '0')}" data-category="${project.category.join(' ')}">
        <div class="project-body">
          <div class="project-meta"><span>${project.year}</span><span class="project-status">${t(project.statusKey)}</span></div>
          <h3>${project.title[state.lang]}</h3>
          <p>${project.description[state.lang]}</p>
          <p class="project-impact">${project.impact[state.lang]}</p>
          <div class="tag-row">${project.tags.map((tag) => `<span>${escapeHtml(tag)}</span>`).join('')}</div>
          <div class="project-actions">
            <button class="project-link" type="button" data-project="${project.id}">${t('project.case')} <span aria-hidden="true">↗</span></button>
            ${projectLinks(project, 'project-link')}
            ${privateNote}
          </div>
        </div>
        ${renderVisual(project)}
      </article>`;
    })
    .join('');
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
  const project = projects.find((item) => item.id === id);
  if (!project) return;
  openCaseId = null;
  lastFocusedElement = document.activeElement;
  const links = projectLinks(project, 'button button-secondary');
  const visual = project.visual ?? {};
  let media = '';
  if (visual.image) {
    const fit = visual.fit === 'contain' ? ' is-logo' : '';
    media += `<img class="modal-image${fit}" src="${visual.image}" alt="${escapeHtml(visual.alt?.[state.lang] ?? '')}" loading="lazy" decoding="async" />`;
  }
  if (visual.bars) {
    media += `<div class="modal-chart" role="img" aria-label="${escapeHtml(
      `${visual.bars.label[state.lang]}. ${chartSummary(visual.bars)}`
    )}">${renderChart(visual.bars)}</div>`;
  }

  $('#modalContent').innerHTML = `
    <div class="modal-inner">
      <article class="modal-hero">
        <p class="eyebrow">${t('modal.caseStudy')} • ${project.year}</p>
        <h2 id="modalTitle">${project.title[state.lang]}</h2>
        <p class="modal-summary">${project.description[state.lang]}</p>
        <div class="tag-row">${project.tags.map((tag) => `<span>${escapeHtml(tag)}</span>`).join('')}</div>
        ${links ? `<div class="project-actions modal-actions">${links}</div>` : ''}
        ${media}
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

const caseSectionOrder = [
  'overview',
  'problem',
  'role',
  'architecture',
  'decisions',
  'challenges',
  'validation',
  'outcomes',
  'limitations'
];

function renderParagraphs(lines) {
  const html = [];
  let list = [];
  const flush = () => {
    if (list.length) html.push(`<ul class="case-list">${list.join('')}</ul>`);
    list = [];
  };
  lines.forEach((line) => {
    if (line.startsWith('• ')) {
      list.push(`<li>${escapeHtml(line.slice(2))}</li>`);
    } else {
      flush();
      html.push(`<p>${escapeHtml(line)}</p>`);
    }
  });
  flush();
  return html.join('');
}

const stepNodes = (step) => (Array.isArray(step) ? step : step.nodes);

function renderFlow(diagram) {
  const lang = state.lang;
  const kinds = new Set();
  let index = 0;
  const steps = diagram.steps
    .map((step) => {
      const items = stepNodes(step);
      const nodes = items
        .map((item) => {
          kinds.add(item.kind);
          const current = index++;
          return `<button class="flow-node kind-${item.kind}" type="button" data-node="${current}" aria-pressed="${current === 0}" aria-controls="flowDetail">
              <span class="flow-node-kind">${t(`case.kind.${item.kind}`)}</span>
              <span class="flow-node-title">${escapeHtml(item.title[lang])}</span>
            </button>`;
        })
        .join('');
      const parallel = items.length > 1 ? ' is-parallel' : '';
      if (step.group) {
        return `<li class="flow-step flow-group${parallel}">
            <span class="flow-group-label">${escapeHtml(step.group[lang])}</span>
            <div class="flow-group-nodes">${nodes}</div>
          </li>`;
      }
      return `<li class="flow-step${parallel}">${nodes}</li>`;
    })
    .join('');
  const first = stepNodes(diagram.steps[0])[0];
  const legend = [...kinds]
    .map(
      (kind) =>
        `<li><span class="flow-dot kind-${kind}" aria-hidden="true"></span>${t(`case.kind.${kind}`)}</li>`
    )
    .join('');
  return `
    <figure class="flow" aria-labelledby="flowCaption">
      <figcaption id="flowCaption" class="flow-caption">${escapeHtml(diagram.label[lang])}</figcaption>
      <p class="flow-hint">${t('case.flowHint')}</p>
      <ol class="flow-steps">${steps}</ol>
      <div class="flow-detail" id="flowDetail" aria-live="polite">
        <strong>${escapeHtml(first.title[lang])}</strong>
        <p>${escapeHtml(first.text[lang])}</p>
      </div>
      <ul class="flow-legend" aria-label="${t('case.legend')}">${legend}</ul>
    </figure>`;
}

function selectFlowNode(button) {
  const figure = button.closest('.flow');
  const caseData = aiCases.find((item) => item.id === openCaseId);
  if (!figure || !caseData?.diagram) return;
  const nodes = caseData.diagram.steps.flatMap(stepNodes);
  const item = nodes[Number(button.dataset.node)];
  $$('.flow-node', figure).forEach((other) =>
    other.setAttribute('aria-pressed', String(other === button))
  );
  $('.flow-detail', figure).innerHTML =
    `<strong>${escapeHtml(item.title[state.lang])}</strong><p>${escapeHtml(item.text[state.lang])}</p>`;
}

function initFlowKeyboard(scope) {
  scope.addEventListener('keydown', (event) => {
    const current = event.target.closest('.flow-node');
    if (!current) return;
    const nodes = $$('.flow-node', current.closest('.flow'));
    const position = nodes.indexOf(current);
    const moves = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 };
    let next = null;
    if (event.key in moves) next = nodes[position + moves[event.key]];
    if (event.key === 'Home') next = nodes[0];
    if (event.key === 'End') next = nodes[nodes.length - 1];
    if (!next) return;
    event.preventDefault();
    next.focus();
    selectFlowNode(next);
  });
}

function renderCase(id) {
  const caseData = aiCases.find((item) => item.id === id);
  if (!caseData) return false;
  const lang = state.lang;
  const links = [
    caseData.links.repo
      ? `<a class="button button-secondary" href="${caseData.links.repo}" target="_blank" rel="noopener noreferrer">${t('case.repo')} <span aria-hidden="true">↗</span></a>`
      : '',
    caseData.links.demo
      ? `<a class="button button-secondary" href="${caseData.links.demo}" target="_blank" rel="noopener noreferrer">${t('case.demo')} <span aria-hidden="true">↗</span></a>`
      : ''
  ].join('');
  const demoNote = [caseData.links.demoNote, caseData.links.note]
    .filter(Boolean)
    .map((note) => `<p class="case-note">${escapeHtml(note[lang])}</p>`)
    .join('');
  const evidence = caseData.evidence
    .map((key) => `<li class="evidence-${key}">${t(`case.evidence.${key}`)}</li>`)
    .join('');
  const sections = caseSectionOrder
    .map((key) => {
      const section = caseData.sections.find((item) => item.key === key);
      const diagram =
        key === 'architecture' && caseData.diagram ? renderFlow(caseData.diagram) : '';
      if (!section && !diagram) return '';
      const body = section ? renderParagraphs(section[lang]) : '';
      return `<section class="modal-section case-section"><h3>${t(`case.${key}`)}</h3>${body}${diagram}</section>`;
    })
    .join('');

  $('#modalContent').innerHTML = `
    <div class="modal-inner case-inner">
      <article class="modal-hero">
        <p class="eyebrow">${t('case.label')} • ${caseData.year}</p>
        <h2 id="modalTitle">${escapeHtml(caseData.title[lang])}</h2>
        <p class="modal-summary">${escapeHtml(caseData.summary[lang])}</p>
        <h3 class="case-meta-title">${t('case.evidence')}</h3>
        <ul class="case-evidence">${evidence}</ul>
        <h3 class="case-meta-title">${t('case.stack')}</h3>
        <div class="tag-row">${caseData.stack.map((tag) => `<span>${escapeHtml(tag)}</span>`).join('')}</div>
        ${links ? `<div class="project-actions modal-actions">${links}</div>` : ''}
        ${demoNote}
      </article>
      <div class="modal-sections">${sections}</div>
    </div>`;
  openCaseId = id;
  return true;
}

function openCase(id) {
  lastFocusedElement = document.activeElement;
  if (!renderCase(id)) return;
  $('#projectModal').showModal();
  document.body.style.overflow = 'hidden';
  $('#modalClose').focus();
}

function closeModal() {
  const modal = $('#projectModal');
  if (modal.open) modal.close();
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

function updateMarqueeLabel() {
  const button = $('#marqueeToggle');
  if (!button) return;
  const paused = button.getAttribute('aria-pressed') === 'true';
  $('.marquee-toggle-text', button).textContent = t(paused ? 'tools.play' : 'tools.pause');
}

function initMarqueeToggle() {
  const button = $('#marqueeToggle');
  if (!button) return;
  button.addEventListener('click', () => {
    const paused = button.getAttribute('aria-pressed') !== 'true';
    button.setAttribute('aria-pressed', String(paused));
    document.documentElement.classList.toggle('marquee-paused', paused);
    storageSet('portfolio-marquee', paused ? 'paused' : 'running');
    ensureData().then(updateMarqueeLabel);
  });

  if (storageGet('portfolio-marquee') === 'paused') {
    button.setAttribute('aria-pressed', 'true');
    document.documentElement.classList.add('marquee-paused');
    ensureData().then(updateMarqueeLabel);
  }
}

function initCarousel(root) {
  const viewport = $('.carousel-viewport', root);
  const slides = $$('.carousel-slide', root);
  const prev = $('[data-carousel-prev]', root);
  const next = $('[data-carousel-next]', root);
  const dotsWrap = $('.carousel-dots', root);
  if (!viewport || !slides.length) return;

  dotsWrap.innerHTML = slides
    .map(
      (_, index) =>
        `<button class="carousel-dot" type="button" data-index="${index}" aria-controls="${viewport.id}"></button>`
    )
    .join('');
  const dots = $$('.carousel-dot', dotsWrap);
  const offset = (index) => slides[index].offsetLeft - slides[0].offsetLeft;
  const maxScroll = () => viewport.scrollWidth - viewport.clientWidth;

  const currentIndex = () => {
    if (viewport.scrollLeft >= maxScroll() - 4) return slides.length - 1;
    let best = 0;
    let distance = Infinity;
    slides.forEach((_, index) => {
      const delta = Math.abs(offset(index) - viewport.scrollLeft);
      if (delta < distance) {
        distance = delta;
        best = index;
      }
    });
    return best;
  };

  const goTo = (index) => {
    const target = Math.max(0, Math.min(slides.length - 1, index));
    viewport.scrollTo({
      left: Math.min(offset(target), maxScroll()),
      behavior: reducedMotion.matches ? 'auto' : 'smooth'
    });
  };

  const update = () => {
    const active = currentIndex();
    dots.forEach((dot, index) => {
      if (index === active) dot.setAttribute('aria-current', 'true');
      else dot.removeAttribute('aria-current');
    });
    prev.disabled = viewport.scrollLeft <= 4;
    next.disabled = viewport.scrollLeft >= maxScroll() - 4;
  };

  let frame = 0;
  const scheduleUpdate = () => {
    cancelAnimationFrame(frame);
    frame = requestAnimationFrame(update);
  };

  prev.addEventListener('click', () => goTo(currentIndex() - 1));
  next.addEventListener('click', () => {
    const index = currentIndex();
    goTo(offset(index) > viewport.scrollLeft + 4 ? index : index + 1);
  });
  dots.forEach((dot) => dot.addEventListener('click', () => goTo(Number(dot.dataset.index))));
  viewport.addEventListener('scroll', scheduleUpdate, { passive: true });
  window.addEventListener('resize', scheduleUpdate, { passive: true });
  viewport.addEventListener('keydown', (event) => {
    const keys = {
      ArrowLeft: () => goTo(currentIndex() - 1),
      ArrowRight: () => goTo(currentIndex() + 1),
      Home: () => goTo(0),
      End: () => goTo(slides.length - 1)
    };
    if (event.target !== viewport || !keys[event.key]) return;
    event.preventDefault();
    keys[event.key]();
  });

  const relabel = () =>
    dots.forEach((dot, index) =>
      dot.setAttribute('aria-label', `${t('carousel.goTo')} ${index + 1} / ${slides.length}`)
    );

  relabel();
  update();
  carousels.push({ relabel });
  root.classList.add('carousel-ready');
}

function initReveal() {
  document.documentElement.classList.add('reveal-ready');

  if (reducedMotion.matches || !('IntersectionObserver' in window)) {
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
  if (!('IntersectionObserver' in window)) return;
  const sections = $$('main section[id]');
  const navLinks = $$('#mainNav > a');
  const sectionObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        navLinks.forEach((link) => {
          const active = link.getAttribute('href') === `#${entry.target.id}`;
          link.classList.toggle('active', active);
          if (active) link.setAttribute('aria-current', 'location');
          else link.removeAttribute('aria-current');
        });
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
  applyTheme();
  if (state.lang !== 'en') {
    ensureData()
      .then(applyLanguage)
      .catch(() => document.documentElement.classList.remove('i18n-pending'));
  } else {
    document.documentElement.classList.remove('i18n-pending');
  }

  const currentYear = String(new Date().getFullYear());
  if ($('#currentYear').textContent !== currentYear) {
    $('#currentYear').textContent = currentYear;
  }

  $('#languageToggle').addEventListener('click', async () => {
    await ensureData();
    state.lang = state.lang === 'pt' ? 'en' : 'pt';
    storageSet('portfolio-lang', state.lang);
    updateLanguageUrl();
    applyLanguage();
  });

  $('#themeToggle').addEventListener('click', () => {
    state.theme = state.theme === 'dark' ? 'light' : 'dark';
    storageSet('portfolio-theme', state.theme);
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
  $$('#mainNav a').forEach((link) => link.addEventListener('click', closeMenu));

  $$('.filter-button').forEach((button) =>
    button.addEventListener('click', async () => {
      await ensureData();
      $$('.filter-button').forEach((other) => {
        other.classList.toggle('active', other === button);
        other.setAttribute('aria-pressed', String(other === button));
      });
      state.filter = button.dataset.filter;
      renderProjects();
    })
  );

  document.addEventListener('click', async (event) => {
    const trigger = event.target.closest('[data-project]');
    if (!trigger) return;
    await ensureData();
    openProject(trigger.dataset.project);
  });

  document.addEventListener('click', async (event) => {
    const trigger = event.target.closest('[data-case]');
    if (!trigger) return;
    await ensureCases();
    openCase(trigger.dataset.case);
  });

  $('#modalContent').addEventListener('click', (event) => {
    const button = event.target.closest('.flow-node');
    if (button) selectFlowNode(button);
  });
  initFlowKeyboard($('#modalContent'));

  $('#modalClose').addEventListener('click', closeModal);
  $('#projectModal').addEventListener('click', (event) => {
    if (event.target === $('#projectModal')) closeModal();
  });
  $('#projectModal').addEventListener('close', () => {
    document.body.style.overflow = '';
    openCaseId = null;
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
    await ensureData();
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
  backToTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: reducedMotion.matches ? 'auto' : 'smooth' });
    $('.brand')?.focus({ preventScroll: true });
  });

  initMarqueeToggle();
  $$('[data-carousel]').forEach(initCarousel);
  if (state.lang === 'en') ensureData().then(() => carousels.forEach((c) => c.relabel()));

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
