import { expect, test } from '@playwright/test';

test.describe('teplylabs.dev site structure', () => {
  test('renders the Lab Bench homepage with above-nav hero, sticky brand reveal, modules, and Lab Notes preview', async ({
    page,
  }) => {
    const errors: string[] = [];
    page.on('pageerror', (error) => errors.push(error.message));

    await page.goto('/');

    await expect(page).toHaveTitle('teplylabs.dev — David Teply');
    await expect(page.getByRole('heading', { level: 1, name: 'teplylabs.dev' })).toBeVisible();
    await expect(
      page.locator('tep-site-hero').getByText('David Teply', { exact: true }),
    ).toBeVisible();
    await expect(page.getByText('Currently building: Rikkle')).toBeVisible();

    // Hero sits above the sticky header, and header brand stays hidden until scrolled.
    const heroBox = await page.locator('tep-site-hero').boundingBox();
    const headerBox = await page.locator('header.site-header').boundingBox();
    expect(heroBox).not.toBeNull();
    expect(headerBox).not.toBeNull();
    expect((heroBox?.y ?? 0) + (heroBox?.height ?? 0)).toBeLessThanOrEqual((headerBox?.y ?? 0) + 2);

    const headerBrand = page.locator('header.site-header a.brand');
    await expect(headerBrand).toBeHidden();

    // Scroll past the hero so the header sticks and reveals the compact brand lockup.
    await page.evaluate(() => window.scrollTo(0, 420));
    await expect(headerBrand).toBeVisible();

    await expect(page.getByText('LAB-01')).toBeVisible();
    await expect(page.getByRole('heading', { level: 3, name: 'Vireo' })).toBeVisible();
    await expect(page.getByText('LAB-02')).toBeVisible();
    await expect(page.getByRole('heading', { level: 3, name: 'Rikkle' })).toBeVisible();
    await expect(page.getByText('LAB-03')).toBeVisible();
    await expect(page.getByRole('heading', { level: 3, name: 'Winkdrop' })).toBeVisible();

    await expect(
      page.getByRole('link', { name: 'LAUNCH Vireo (opens in new tab)' }),
    ).toHaveAttribute('href', 'https://job-tracker-nu-seven-98.vercel.app');
    await expect(
      page.getByRole('link', { name: 'LAUNCH Rikkle (opens in new tab)' }),
    ).toHaveAttribute('href', 'https://rikkle.vercel.app');
    await expect(
      page.getByRole('link', { name: 'LAUNCH Winkdrop (opens in new tab)' }),
    ).toHaveAttribute('href', 'https://winkdrop.vercel.app');

    await expect(page.getByRole('heading', { level: 2, name: 'Lab Notes' })).toBeVisible();
    expect(errors).toEqual([]);
  });

  test('navigates from a project card to its dedicated project detail page and related Lab Note', async ({
    page,
  }) => {
    await page.goto('/');

    await page.getByRole('link', { name: 'DETAILS for Winkdrop' }).click();
    await expect(page).toHaveURL(/\/projects\/winkdrop$/);
    await expect(page).toHaveTitle('Winkdrop | Projects | teplylabs.dev');
    await expect(page.locator('tep-site-hero')).toHaveCount(0);
    await expect(page.locator('header.site-header a.brand')).toBeVisible();
    await expect(page.getByRole('heading', { level: 1, name: 'Winkdrop' })).toBeVisible();
    await expect(
      page.getByRole('link', { name: 'LAUNCH APP Winkdrop (opens in new tab)' }),
    ).toHaveAttribute('href', 'https://winkdrop.vercel.app');
    await expect(
      page.getByRole('link', { name: 'daveteply/web-games on GitHub (opens in new tab)' }),
    ).toHaveAttribute('href', 'https://github.com/daveteply/web-games');

    await page
      .getByRole('link', { name: /Guardrails for AI-Assisted Side Project Sprints/ })
      .click();
    await expect(page).toHaveURL(/\/notes\/practical-ai-dev-workflows$/);
    await expect(page.getByRole('link', { name: /LAB-03 \/\/ Winkdrop/ })).toBeVisible();
  });

  test('navigates to Lab Notes, filters by category, and opens a note detail view', async ({
    page,
  }) => {
    await page.goto('/');

    await page
      .getByRole('navigation', { name: 'Primary' })
      .getByRole('link', { name: 'Lab Notes' })
      .click();
    await expect(page).toHaveURL(/\/notes$/);
    await expect(page).toHaveTitle('Lab Notes | teplylabs.dev');
    await expect(page.locator('tep-site-hero')).toHaveCount(0);
    await expect(page.locator('header.site-header a.brand')).toBeVisible();
    await expect(page.getByRole('heading', { level: 1, name: 'Lab Notes' })).toBeVisible();

    await page.getByRole('button', { name: 'Workshop' }).click();
    await expect(page.getByRole('button', { name: 'Workshop' })).toHaveAttribute(
      'aria-pressed',
      'true',
    );
    await expect(page.getByText('Showing 1 entry in Workshop')).toBeVisible();

    await page.getByRole('link', { name: /Quick FFmpeg Cut Scripts/ }).click();
    await expect(page).toHaveURL(/\/notes\/ffmpeg-trim-scripts-and-bench-fixes$/);
    await expect(
      page.getByRole('heading', {
        level: 1,
        name: 'Quick FFmpeg Cut Scripts & Weekend Workshop Fixes',
      }),
    ).toBeVisible();
    await expect(page.getByRole('link', { name: /Back to Lab Notes/ })).toBeVisible();
  });

  test('toggles Lab Mode switch in the footer and persists across reload', async ({ page }) => {
    await page.goto('/');

    const labSwitch = page.getByRole('switch', { name: 'Lab Mode' });
    await expect(labSwitch).toHaveAttribute('aria-checked', 'false');

    await labSwitch.click();
    await expect(labSwitch).toHaveAttribute('aria-checked', 'true');
    await expect(page.locator('html')).toHaveAttribute('data-lab-mode', 'on');

    await page.reload();
    await expect(page.locator('html')).toHaveAttribute('data-lab-mode', 'on');
    await expect(page.getByRole('switch', { name: 'Lab Mode' })).toHaveAttribute(
      'aria-checked',
      'true',
    );
  });

  test('toggles color scheme in the header and persists across reload', async ({ page }) => {
    await page.goto('/');

    const themeButton = page.getByRole('button', { name: /Switch to (dark|light) theme/ });
    const initialLabel = await themeButton.getAttribute('aria-label');
    await themeButton.click();

    await expect(themeButton).not.toHaveAttribute('aria-label', initialLabel ?? '');
    const updatedLabel = await themeButton.getAttribute('aria-label');

    await page.reload();
    await expect(page.getByRole('button', { name: updatedLabel ?? '' })).toBeVisible();
  });

  test('remains overflow-free and keeps sticky nav above the fold on a 375px mobile viewport', async ({
    page,
  }) => {
    await page.setViewportSize({ width: 375, height: 812 });
    await page.goto('/');

    const hasHorizontalOverflow = await page.evaluate(
      () => document.documentElement.scrollWidth > document.documentElement.clientWidth,
    );
    expect(hasHorizontalOverflow).toBe(false);

    const headerBox = await page.locator('header.site-header').boundingBox();
    expect(headerBox).not.toBeNull();
    expect((headerBox?.y ?? 0) + (headerBox?.height ?? 0)).toBeLessThan(812);
  });
});
