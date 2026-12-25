import { expect, test } from '@playwright/test';

test.describe('teplylabs.dev shell', () => {
  test('loads the application shell without errors', async ({ page }) => {
    const errors: string[] = [];
    page.on('pageerror', (error) => errors.push(error.message));

    await page.goto('/');

    await expect(page).toHaveTitle('teplylabs.dev');
    await expect(page.locator('tep-root')).toBeAttached();
    expect(errors).toEqual([]);
  });
});
