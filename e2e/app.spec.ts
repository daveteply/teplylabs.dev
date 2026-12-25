import { expect, test } from '@playwright/test';

test.describe('teplylabs.dev site structure', () => {
  test('renders the Lab Bench homepage with hero, status bar, modules, and Lab Notes preview', async ({
    page,
  }) => {
    const errors: string[] = [];
    page.on('pageerror', (error) => errors.push(error.message));

    await page.goto('/');

    await expect(page).toHaveTitle('teplylabs.dev — David Teply');
    await expect(page.getByRole('heading', { level: 1, name: 'David Teply' })).toBeVisible();
    await expect(page.getByText('Currently building: Rikkle')).toBeVisible();

    await expect(page.getByText('LAB-01')).toBeVisible();
    await expect(page.getByRole('heading', { level: 3, name: 'Vireo' })).toBeVisible();
    await expect(page.getByText('LAB-02')).toBeVisible();
    await expect(page.getByRole('heading', { level: 3, name: 'Rikkle' })).toBeVisible();
    await expect(page.getByText('LAB-03')).toBeVisible();
    await expect(page.getByRole('heading', { level: 3, name: 'Winkdrop' })).toBeVisible();

    await expect(page.getByRole('heading', { level: 2, name: 'Lab Notes' })).toBeVisible();
    expect(errors).toEqual([]);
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

  test('remains overflow-free on a 375px mobile viewport', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 812 });
    await page.goto('/');

    const hasHorizontalOverflow = await page.evaluate(
      () => document.documentElement.scrollWidth > document.documentElement.clientWidth,
    );
    expect(hasHorizontalOverflow).toBe(false);
  });
});
