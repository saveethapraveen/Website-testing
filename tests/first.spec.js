import { test, expect } from '@playwright/test';
test('homepage show the shop name', async ({ page }) => {
    await page.goto("https://practicesoftwaretesting.com");
    await expect(page).toHaveTitle(/Toolshop/);
});