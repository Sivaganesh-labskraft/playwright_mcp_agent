// @ts-check
import { test, expect } from '@playwright/test';

test('has title', async ({ page }) => {
  await page.goto('https://playwright.dev/');

  // Expect a title "to contain" a substring.
  await expect(page).toHaveTitle(/Playwright/);
});

test('get started link', async ({ page }) => {
  await page.goto('https://playwright.dev/');

  // Click the get started link.
  await page.getByRole('link', { name: 'Get started' }).click();

  // Expects page to have a heading with the name of Installation.
  await expect(page.getByRole('heading', { name: 'Installation' })).toBeVisible();
});

test('google search', async ({ page }) => {
  await page.goto('https://google.com');

  // Fill the search box with 'playwright test'
  await page.getByRole('combobox', { name: 'Search' }).fill('playwright test');

  // Press Enter to search
  await page.keyboard.press('Enter');

  // Expect the title to contain the search term
  await expect(page).toHaveTitle(/playwright test - Google Search/);
});
