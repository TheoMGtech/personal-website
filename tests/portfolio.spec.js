import { expect, test } from '@playwright/test';

test('home page loads core portfolio content', async ({ page }) => {
  await page.goto('/');

  await expect(page).toHaveTitle(/Theo Martins/);
  await expect(page.getByRole('heading', { name: /problemas complexos/i })).toBeVisible();
  await page.goto('/#projetos');
  await expect(page.locator('#projectsGrid .project-card')).toHaveCount(8);
});

test('language toggle switches visible content', async ({ page }) => {
  await page.goto('/');

  await page.locator('#languageToggle').click();

  await expect(page.getByRole('heading', { name: /complex problems/i })).toBeVisible();
  await expect(page.locator('#languageToggle')).toHaveText('PT');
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
  await expect(page.locator('#projectsGrid .project-card')).toHaveCount(3);

  await page.locator('[data-filter="ai"]').click();
  await expect(page.locator('#projectsGrid .project-card')).toHaveCount(6);

  await page.locator('[data-filter="all"]').click();
  await expect(page.locator('#projectsGrid .project-card')).toHaveCount(8);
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

  await expect(page.locator('#projectsGrid .project-card')).toHaveCount(8);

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
    'https://kartwinnerrace.com.br/',
    'https://latinamericanleadershipacademy.org/',
    'https://www.jbs.com.br/',
    'https://institutojef.org.br/',
    'https://etapa.com.br/grupo-etapa'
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
  await expect(page.locator('.tools-sequence:not([aria-hidden]) .tool-logo')).toHaveCount(30);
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

  await expect(page.locator('a[href="curriculo.html?lang=pt"]')).toBeVisible();

  await page.goto('/curriculo.html?lang=pt');
  await expect(page).toHaveTitle(/Curr/i);
  await expect(page.locator('#resumePt')).toBeVisible();
  await expect(page.locator('#resumeEn')).toBeHidden();
});

test('resume follows the current English language selection', async ({ page }) => {
  await page.goto('/');

  await page.locator('#languageToggle').click();
  await expect(page.locator('#resumeLink')).toHaveAttribute('href', 'curriculo.html?lang=en');

  await page.goto('/curriculo.html?lang=en');
  await expect(page).toHaveTitle(/Resume/i);
  await expect(page.locator('#resumeEn')).toBeVisible();
  await expect(page.locator('#resumePt')).toBeHidden();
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
