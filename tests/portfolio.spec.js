import { expect, test } from '@playwright/test';

test('home page loads core portfolio content', async ({ page }) => {
  await page.goto('/');

  await expect(page).toHaveTitle(/Theo Correia Martins/);
  await expect(page.locator('html')).toHaveAttribute('lang', 'en');
  await expect(page.getByRole('heading', { level: 1, name: /real operations/i })).toBeVisible();
  await expect(page.locator('img.portrait')).toHaveAttribute('src', 'assets/profile-photo.jpg');
  await page.goto('/#projetos');
  await expect(page.locator('#projectsGrid .project-card')).toHaveCount(11);
});

test('language toggle switches content without reloading and persists', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('#languageToggle')).toHaveText('PT');
  await page.evaluate(() => {
    window.__sameDocument = true;
  });

  await page.locator('#languageToggle').click();

  await expect(page.locator('html')).toHaveAttribute('lang', 'pt-BR');
  await expect(page.getByRole('heading', { level: 1, name: /operações reais/i })).toBeVisible();
  await expect(page.locator('#languageToggle')).toHaveText('EN');
  await expect(page).toHaveURL(/[?&]lang=pt/);
  await expect(page).toHaveTitle(/Engenharia Aplicada/);
  expect(await page.evaluate(() => window.__sameDocument)).toBe(true);

  await page.goto('/');
  await expect(page.locator('html')).toHaveAttribute('lang', 'pt-BR');
  await expect(page.getByRole('heading', { level: 1, name: /operações reais/i })).toBeVisible();

  await page.locator('#languageToggle').click();
  await expect(page.locator('html')).toHaveAttribute('lang', 'en');
  await expect(page).not.toHaveURL(/lang=/);
});

test('lang query parameter selects Portuguese', async ({ page }) => {
  await page.goto('/?lang=pt');

  await expect(page.locator('html')).toHaveAttribute('lang', 'pt-BR');
  await expect(page.locator('#sobre h2')).toHaveText(/Curioso/);
  await expect(page.locator('img.portrait')).toHaveAttribute('alt', /Retrato/);
  await expect(page.locator('#menuToggle')).toHaveAttribute('aria-label', 'Abrir menu');
});

test('theme toggle changes persisted theme', async ({ page }) => {
  await page.goto('/');

  const initialTheme = await page.locator('html').getAttribute('data-theme');
  await page.locator('#themeToggle').click();

  await expect(page.locator('html')).not.toHaveAttribute('data-theme', initialTheme ?? '');
});

test('project filters update visible project cards', async ({ page }) => {
  await page.goto('/#projetos');

  await page.locator('[data-filter="enterprise"]').click();

  await expect(page.locator('[data-filter="enterprise"]')).toHaveClass(/active/);
  await expect(page.locator('[data-filter="enterprise"]')).toHaveAttribute('aria-pressed', 'true');
  await expect(page.locator('#projectsGrid .project-card')).toHaveCount(2);

  for (const [filter, count] of [
    ['engineering', 2],
    ['ai', 5],
    ['product', 5],
    ['academic', 5],
    ['all', 11]
  ]) {
    await page.locator(`[data-filter="${filter}"]`).click();
    await expect(page.locator('#projectsGrid .project-card')).toHaveCount(count);
  }
});

test('project modal opens and closes', async ({ page }) => {
  await page.goto('/#projetos');

  await page.locator('[data-project]').first().click();
  await expect(page.locator('#projectModal')).toBeVisible();
  await expect(page.locator('#modalTitle')).toBeVisible();
  await expect(page.locator('.modal-hero')).toBeVisible();

  await page.locator('#modalClose').click();
  await expect(page.locator('#projectModal')).not.toBeVisible();

  await page.locator('[data-project]').first().click();
  await page.keyboard.press('Escape');
  await expect(page.locator('#projectModal')).not.toBeVisible();
});

test('case study modal keeps a consistent layout for every project', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/#projetos');

  await expect(page.locator('#projectsGrid .project-card')).toHaveCount(11);

  const projectButtons = page.locator('#projectsGrid [data-project]');
  const totalProjects = await projectButtons.count();

  for (let index = 0; index < totalProjects; index += 1) {
    await projectButtons.nth(index).click();
    await expect(page.locator('#projectModal')).toBeVisible();

    const metrics = await page.evaluate(() => {
      const modal = document.querySelector('#projectModal');
      const title = document.querySelector('#modalTitle');
      const sections = document.querySelector('.modal-sections');
      const titleRect = title.getBoundingClientRect();
      const sectionsRect = sections.getBoundingClientRect();

      return {
        modalOverflow: modal.scrollHeight - modal.clientHeight,
        titleOverlapsSections:
          titleRect.left < sectionsRect.right &&
          titleRect.right > sectionsRect.left &&
          titleRect.top < sectionsRect.bottom &&
          titleRect.bottom > sectionsRect.top,
        titleFontSize: Number.parseFloat(getComputedStyle(title).fontSize)
      };
    });

    expect(metrics.modalOverflow).toBeLessThanOrEqual(1);
    expect(metrics.titleOverlapsSections).toBe(false);
    expect(metrics.titleFontSize).toBeLessThanOrEqual(58);

    await page.locator('#modalClose').click();
    await expect(page.locator('#projectModal')).not.toBeVisible();
  }
});

test('fullscreen menu opens and closes from navigation', async ({ page }) => {
  await page.goto('/');

  await page.locator('#menuToggle').click();
  await expect(page.locator('#menuToggle')).toHaveAttribute('aria-expanded', 'true');
  await expect(page.locator('body')).toHaveClass(/menu-open/);
  await expect(page.locator('#mainNav')).toHaveClass(/open/);

  await page.locator('#mainNav a[href="#sobre"]').click();
  await expect(page.locator('#menuToggle')).toHaveAttribute('aria-expanded', 'false');
  await expect(page.locator('body')).not.toHaveClass(/menu-open/);
});

test('fullscreen menu closes with Escape', async ({ page }) => {
  await page.goto('/');

  await page.locator('#menuToggle').click();
  await expect(page.locator('#menuToggle')).toHaveAttribute('aria-expanded', 'true');
  await page.keyboard.press('Escape');

  await expect(page.locator('#menuToggle')).toHaveAttribute('aria-expanded', 'false');
  await expect(page.locator('#mainNav')).not.toHaveClass(/open/);
});

test('trajectory strip uses logo carousel without scroll button', async ({ page }) => {
  await page.goto('/');

  await expect(page.locator('.scroll-orbit')).toHaveCount(0);
  await expect(page.locator('.trust-carousel')).toBeVisible();
  await expect(page.locator('.trust-logo img')).toHaveCount(10);
  await expect(page.locator('.trust-sequence:not([aria-hidden]) .trust-logo')).toHaveCount(5);

  const expectedLinks = [
    'https://www.jbs.com.br/',
    'https://institutojef.org.br/',
    'https://latinamericanleadershipacademy.org/',
    'https://etapa.com.br/grupo-etapa',
    'https://kartwinnerrace.com.br/'
  ];
  await expect(
    page.locator('.trust-sequence:not([aria-hidden]) .trust-logo').first()
  ).toHaveAttribute('href', expectedLinks[0]);
  for (const href of expectedLinks.slice(1)) {
    await expect(
      page.locator(`.trust-sequence:not([aria-hidden]) .trust-logo[href="${href}"]`)
    ).toHaveCount(1);
  }

  const loadedLogos = await page
    .locator('.trust-logo img')
    .evaluateAll(
      (images) =>
        images.filter((image) => image instanceof HTMLImageElement && image.naturalWidth > 0).length
    );
  expect(loadedLogos).toBe(10);
});

test('tools carousel shows technology logos', async ({ page }) => {
  await page.goto('/#competencias');

  await expect(page.locator('.tools-showcase')).toBeVisible();
  await expect(page.locator('.tools-sequence:not([aria-hidden]) .tool-logo')).toHaveCount(31);
  await expect(page.locator('.tools-sequence:not([aria-hidden]) .tool-logo').first()).toHaveText(
    'Python'
  );
});

test('content below trajectory remains visible if app script is delayed', async ({ page }) => {
  await page.route('**/app.js', (route) => route.abort());
  await page.goto('/');

  await page.locator('#sobre').scrollIntoViewIfNeeded();

  await expect(page.locator('#sobre h2')).toBeVisible();
  await expect(page.locator('#experiencia h2')).toBeVisible();
  await expect(page.locator('html')).not.toHaveClass(/reveal-ready/);
});

test('resume page is linked and loads', async ({ page }) => {
  await page.goto('/');

  await expect(page.locator('a[href="curriculo.html?lang=en"]')).toBeVisible();

  await page.goto('/curriculo.html');
  await expect(page).toHaveTitle(/Résumé/);
  await expect(page.locator('#resumeEn')).toBeVisible();
  await expect(page.locator('#resumePt')).toBeHidden();

  await page.goto('/curriculo.html?lang=pt');
  await expect(page).toHaveTitle(/Curr/i);
  await expect(page.locator('#resumePt')).toBeVisible();
  await expect(page.locator('#resumeEn')).toBeHidden();
});

test('resume follows the current Portuguese language selection', async ({ page }) => {
  await page.goto('/');

  await page.locator('#languageToggle').click();
  await expect(page.locator('#resumeLink')).toHaveAttribute('href', 'curriculo.html?lang=pt');

  await page.goto('/curriculo.html');
  await expect(page).toHaveTitle(/Currículo/);
  await expect(page.locator('#resumePt')).toBeVisible();
  await expect(page.locator('#resumeEn')).toBeHidden();
});

test('achievements carousel moves with buttons, dots and keyboard', async ({ page }) => {
  await page.goto('/#conquistas');

  const carousel = page.locator('.achievements-carousel');
  const viewport = carousel.locator('.carousel-viewport');
  const prev = carousel.locator('[data-carousel-prev]');
  const next = carousel.locator('[data-carousel-next]');
  const dots = carousel.locator('.carousel-dot');

  await expect(carousel.locator('.carousel-slide')).toHaveCount(6);
  await expect(dots).toHaveCount(6);
  await expect(prev).toBeDisabled();
  await expect(dots.first()).toHaveAttribute('aria-current', 'true');

  await next.click();
  await expect.poll(() => viewport.evaluate((el) => el.scrollLeft)).toBeGreaterThan(0);
  await expect(prev).toBeEnabled();

  await dots.last().click();
  await expect(next).toBeDisabled();
  await expect(dots.last()).toHaveAttribute('aria-current', 'true');

  await viewport.focus();
  await page.keyboard.press('Home');
  await expect.poll(() => viewport.evaluate((el) => el.scrollLeft)).toBeLessThanOrEqual(1);
  await page.keyboard.press('ArrowRight');
  await expect.poll(() => viewport.evaluate((el) => el.scrollLeft)).toBeGreaterThan(0);
});

test('gallery carousel shows five labelled photos', async ({ page }) => {
  await page.goto('/#galeria');

  const slides = page.locator('.gallery-carousel .carousel-slide');
  await expect(slides).toHaveCount(5);
  for (const alt of await slides.locator('img').evaluateAll((imgs) => imgs.map((i) => i.alt))) {
    expect(alt.length).toBeGreaterThan(10);
  }
  await expect(page.locator('.gallery-carousel .carousel-viewport')).toHaveAttribute(
    'aria-roledescription',
    'carousel'
  );
});

test('logo animations can be paused and the choice is kept', async ({ page }) => {
  await page.goto('/');

  const toggle = page.locator('#marqueeToggle');
  await expect(toggle).toHaveAttribute('aria-pressed', 'false');
  await toggle.click();
  await expect(toggle).toHaveAttribute('aria-pressed', 'true');
  await expect(page.locator('html')).toHaveClass(/marquee-paused/);
  await expect(page.locator('.tools-track')).toHaveCSS('animation-play-state', 'paused');

  await page.reload();
  await expect(page.locator('html')).toHaveClass(/marquee-paused/);
});

test('reduced motion stops the logo marquees', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');

  await expect(page.locator('.trust-track')).toHaveCSS('animation-name', 'none');
  await expect(page.locator('.trust-sequence[aria-hidden="true"]')).toBeHidden();
});

test('page exposes SEO metadata', async ({ page }) => {
  await page.goto('/');

  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
    'href',
    'https://theomgtech.github.io/personal-website/'
  );
  await expect(page.locator('link[hreflang="pt-BR"]')).toHaveCount(1);
  await expect(page.locator('meta[property="og:image"]')).toHaveAttribute(
    'content',
    /og-image\.png$/
  );
  const jsonLd = await page.locator('script[type="application/ld+json"]').textContent();
  expect(JSON.parse(jsonLd).mainEntity.name).toBe('Theo Correia Martins');
});

for (const viewport of [
  { width: 320, height: 900 },
  { width: 375, height: 900 },
  { width: 430, height: 900 },
  { width: 768, height: 1000 },
  { width: 1024, height: 900 },
  { width: 1440, height: 1000 }
]) {
  test(`layout has no horizontal overflow at ${viewport.width}px`, async ({ page }) => {
    await page.setViewportSize(viewport);
    await page.goto('/');
    await page.locator('#contato').scrollIntoViewIfNeeded();

    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - document.documentElement.clientWidth
    );

    expect(overflow).toBeLessThanOrEqual(1);
  });
}

test('duplicated marquee logos stay clickable and out of the tab order', async ({ page }) => {
  await page.goto('/');

  const hiddenLinks = page.locator('.trust-sequence[aria-hidden="true"] a.trust-logo');
  await expect(hiddenLinks).toHaveCount(5);
  for (const link of await hiddenLinks.all()) {
    await expect(link).toHaveAttribute('tabindex', '-1');
    await expect(link).toHaveAttribute('href', /^https:\/\//);
  }
  await expect(page.locator('.tools-sequence[aria-hidden="true"] a.tool-logo')).toHaveCount(31);
});

test('AI areas expand and collapse with the keyboard', async ({ page }) => {
  await page.goto('/#ia');

  await expect(page.locator('#ia .ai-area')).toHaveCount(4);
  const area = page.locator('#ai-area-agentic');
  const summary = area.locator('summary');
  await expect(area.locator('.ai-more')).not.toHaveAttribute('open', '');
  await expect(area.locator('.ai-concepts')).toBeHidden();

  await summary.focus();
  await page.keyboard.press('Enter');
  await expect(area.locator('.ai-more')).toHaveAttribute('open', '');
  await expect(area.locator('.ai-concepts dt')).toHaveCount(6);
  await expect(summary).toHaveText(/Close/);

  await page.keyboard.press('Enter');
  await expect(area.locator('.ai-concepts')).toBeHidden();
  await expect(summary).toHaveText(/Explore/);
});

test('every AI case study opens with sections, links and a working diagram', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/#ia');

  const areas = page.locator('#ia .ai-more');
  for (let index = 0; index < 4; index += 1) {
    await areas.nth(index).locator('summary').click();
  }

  const buttons = page.locator('#ia [data-case]');
  await expect(buttons).toHaveCount(6);
  await expect(page.locator('#ai-area-agentic [data-case="empresti"]')).toHaveCount(1);
  await expect(page.locator('#ai-area-agentic [data-case="enterprise-harness"]')).toHaveCount(1);
  const ids = await buttons.evaluateAll((items) => items.map((item) => item.dataset.case));

  for (const id of ids) {
    await page.locator(`#ia [data-case="${id}"]`).click();
    const modal = page.locator('#projectModal');
    await expect(modal).toBeVisible();
    await expect(page.locator('#modalClose')).toBeFocused();
    await expect(modal.locator('.case-evidence li').first()).toBeVisible();
    await expect(modal.locator('.case-section').first()).toBeVisible();

    const repo = modal.locator('a', { hasText: 'Repository' });
    if (id === 'enterprise-harness') {
      await expect(repo).toHaveCount(0);
      await expect(modal.locator('a[href*="github.com"]')).toHaveCount(0);
      await expect(modal.locator('.case-note')).toBeVisible();
    } else {
      await expect(repo).toHaveAttribute('href', /^https:\/\/github\.com\/[\w-]+\/[\w.-]+$/);
    }

    const nodes = modal.locator('.flow-node');
    if ((await nodes.count()) > 1) {
      await expect(nodes.first()).toHaveAttribute('aria-pressed', 'true');
      await nodes.nth(1).click();
      await expect(nodes.nth(1)).toHaveAttribute('aria-pressed', 'true');
      await expect(nodes.first()).toHaveAttribute('aria-pressed', 'false');
      const title = (await nodes.nth(1).locator('.flow-node-title').textContent()).trim();
      await expect(modal.locator('.flow-detail strong')).toHaveText(title);

      await nodes.nth(1).focus();
      await page.keyboard.press('ArrowDown');
      await expect(nodes.nth(2)).toBeFocused();
      await expect(nodes.nth(2)).toHaveAttribute('aria-pressed', 'true');
    }

    const overflow = await page.evaluate(() => {
      const modal = document.querySelector('#projectModal');
      return modal.scrollHeight - modal.clientHeight;
    });
    expect(overflow).toBeLessThanOrEqual(1);

    await page.keyboard.press('Escape');
    await expect(modal).not.toBeVisible();
    await expect(page.locator(`#ia [data-case="${id}"]`)).toBeFocused();
  }
});

test('an open AI case study follows the language toggle', async ({ page }) => {
  await page.goto('/#ia');

  await page.locator('#ai-area-ml summary').click();
  await page.locator('[data-case="neuroanalytics"]').click();
  await expect(page.locator('#modalTitle')).toHaveText(/Review classification/);
  await expect(page.locator('.case-section h3').first()).toHaveText('Problem');

  await page.evaluate(() => document.querySelector('#languageToggle').click());
  await expect(page.locator('#modalTitle')).toHaveText(/Classificação de avaliações/);
  await expect(page.locator('.case-section h3').first()).toHaveText('Problema');
  await expect(page.locator('#ai-area-ml summary')).toHaveText(/Fechar/);
});

test('opening screen fades out on its own and never blocks clicks', async ({ page }) => {
  await page.goto('/');
  const intro = page.locator('.intro');
  await expect(intro).toHaveAttribute('aria-hidden', 'true');
  await expect(intro).toHaveCSS('pointer-events', 'none');
  await expect(intro).toBeHidden({ timeout: 4000 });
});

test('opening screen follows the selected language and respects reduced motion', async ({
  page
}) => {
  await page.goto('/?lang=pt');
  await expect(page.locator('.intro-kicker .intro-pt')).toHaveText('Boas-vindas');
  await expect(page.locator('.intro-kicker .intro-en')).toHaveCSS('display', 'none');

  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.reload();
  await expect(page.locator('.intro')).toBeHidden();
});
