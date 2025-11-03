import { test, expect } from '@playwright/test';

test('главная страница загружается', async ({ page }) => {
  await page.goto('/'); // baseURL + /
  await expect(page.locator('h1')).toContainText('Добро пожаловать');
});

test('переход на страницу "О нас"', async ({ page }) => {
  await page.goto('/');
  await page.click('a[href="/about"]');
  await expect(page).toHaveURL(/.*about/);
  await expect(page.locator('h2')).toHaveText('О нас');
});