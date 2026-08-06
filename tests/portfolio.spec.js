import { expect, test } from '@playwright/test';

test('home page loads core portfolio content', async ({ page }) => {
  await page.goto('/');

  await expect(page).toHaveTitle(/Theo Martins/);
  await expect(page.getByRole('heading', { name: /problemas complexos/i })).toBeVisible();
  await page.locator('#projetos').scrollIntoViewIfNeeded();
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
  await page.goto('/');
  await page.locator('#projetos').scrollIntoViewIfNeeded();

  await page.locator('[data-filter="enterprise"]').click();

  await expect(page.locator('[data-filter="enterprise"]')).toHaveClass(/active/);
  await expect(page.locator('#projectsGrid .project-card')).toHaveCount(3);
});

test('project modal opens and closes', async ({ page }) => {
  await page.goto('/');
  await page.locator('#projetos').scrollIntoViewIfNeeded();

  await page.locator('[data-project]').first().click();
  await expect(page.locator('#projectModal')).toBeVisible();
  await expect(page.locator('#modalTitle')).toBeVisible();

  await page.locator('#modalClose').click();
  await expect(page.locator('#projectModal')).not.toBeVisible();
});

test('mobile menu opens and closes from navigation', async ({ page, isMobile }) => {
  test.skip(!isMobile, 'Mobile navigation behavior is covered in the mobile project.');

  await page.goto('/');

  await page.locator('#menuToggle').click();
  await expect(page.locator('#menuToggle')).toHaveAttribute('aria-expanded', 'true');

  await page.locator('#mainNav a[href="#sobre"]').click();
  await expect(page.locator('#menuToggle')).toHaveAttribute('aria-expanded', 'false');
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
