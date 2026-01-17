import { expect, test } from '@playwright/test';

test('homepage has title and social icons', async ({ page }) => {
  await page.goto('/');
  await expect(page).toHaveTitle(/About/);
  await expect(page.locator('.social')).toBeVisible();
});
