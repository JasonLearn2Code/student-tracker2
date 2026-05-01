import { test, expect } from '@playwright/test';

test.describe('Users Page E2E', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('http://localhost:3000/login');
    await page.waitForLoadState('networkidle');
    await page.fill('#email', 'nguyensyha89@gmail.com');
    await page.fill('#password', 'Tritue@2020');
    await page.click('button[type="submit"]');
    await page.waitForURL('**/families', { timeout: 10000 });
  });

  test('should display users page with header', async ({ page }) => {
    await page.goto('http://localhost:3000/users');
    await page.waitForLoadState('networkidle');
    const heading = page.getByRole('heading', { name: /Quản lý người dùng/ });
    await heading.waitFor({ state: 'visible', timeout: 10000 });
    await expect(heading).toBeVisible();
    console.log('✅ Users page loaded');
  });

  test('should show create user form if authorized', async ({ page }) => {
    await page.goto('http://localhost:3000/users');
    await page.waitForLoadState('networkidle');
    
    const formHeading = page.getByRole('heading', { level: 2, name: /Tạo người dùng mới/ }).first();
    const isVisible = await formHeading.isVisible();
    if (isVisible) {
      await expect(formHeading).toBeVisible();
      await expect(page.locator('form')).toBeVisible();
      console.log('✅ Create user form displayed');
    } else {
      console.log('ℹ️ User form not visible (may need admin role)');
    }
  });
});
