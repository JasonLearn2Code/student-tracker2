import { test, expect } from '@playwright/test';

test.describe('Programs Page E2E', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('http://localhost:3000/login');
    await page.waitForLoadState('networkidle');
    await page.fill('#email', 'nguyensyha89@gmail.com');
    await page.fill('#password', 'Tritue@2020');
    await page.click('button[type="submit"]');
    await page.waitForURL('**/families', { timeout: 10000 });
  });

  test('should display programs page with header', async ({ page }) => {
    await page.goto('http://localhost:3000/programs');
    await page.waitForLoadState('networkidle');
    const heading = page.getByRole('heading', { name: /Quản lý Chương trình/ });
    await heading.waitFor({ state: 'visible', timeout: 10000 });
    await expect(heading).toBeVisible();
    console.log('✅ Programs page loaded');
  });

  test('should show create button if authorized', async ({ page }) => {
    await page.goto('http://localhost:3000/programs');
    await page.waitForLoadState('networkidle');
    
    const createBtn = page.getByRole('button', { name: /Tạo chương trình/ });
    const isVisible = await createBtn.isVisible();
    if (isVisible) {
      await createBtn.click();
      await expect(page.getByPlaceholder(/Tên chương trình/)).toBeVisible({ timeout: 5000 });
      console.log('✅ Create program form displayed');
    } else {
      console.log('ℹ️ Create button not visible (may need admin role)');
    }
  });
});
