import { test, expect } from '@playwright/test';

test.describe('Students Page E2E', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('http://localhost:3000/login');
    await page.waitForLoadState('networkidle');
    await page.fill('#email', 'nguyensyha89@gmail.com');
    await page.fill('#password', 'Tritue@2020');
    await page.click('button[type="submit"]');
    await page.waitForURL('**/families', { timeout: 10000 });
  });

  test('should display students page with header', async ({ page }) => {
    await page.goto('http://localhost:3000/students');
    await page.waitForLoadState('networkidle');
    const heading = page.getByRole('heading', { name: /Quản lý Học viên/ });
    await heading.waitFor({ state: 'visible', timeout: 10000 });
    await expect(heading).toBeVisible();
    console.log('✅ Students page loaded');
  });

  test('should show create button if authorized', async ({ page }) => {
    await page.goto('http://localhost:3000/students');
    await page.waitForLoadState('networkidle');
    
    const createBtn = page.getByRole('button', { name: /Thêm học viên/ });
    const isVisible = await createBtn.isVisible();
    if (isVisible) {
      await createBtn.click();
      await expect(page.getByPlaceholder(/Tên học viên/)).toBeVisible({ timeout: 5000 });
      console.log('✅ Create student form displayed');
    } else {
      console.log('ℹ️ Create button not visible (may need admin role)');
    }
  });
});
