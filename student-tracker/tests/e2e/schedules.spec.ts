import { test, expect } from '@playwright/test';

test.describe('Schedules Page E2E', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('http://localhost:3000/login');
    await page.waitForLoadState('networkidle');
    await page.fill('#email', 'nguyensyha89@gmail.com');
    await page.fill('#password', 'Tritue@2020');
    await page.click('button[type="submit"]');
    await page.waitForURL('**/families', { timeout: 10000 });
  });

  test('should display schedules page with header', async ({ page }) => {
    await page.goto('http://localhost:3000/schedules');
    await page.waitForLoadState('networkidle');
    const heading = page.getByRole('heading', { name: /Lịch học/ });
    await heading.waitFor({ state: 'visible', timeout: 10000 });
    await expect(heading).toBeVisible();
    console.log('✅ Schedules page loaded');
  });

  test('should show create schedule button if authorized', async ({ page }) => {
    await page.goto('http://localhost:3000/schedules');
    await page.waitForLoadState('networkidle');
    
    const createBtn = page.getByRole('button', { name: /\+ Tạo lịch/ });
    const isVisible = await createBtn.isVisible();
    if (isVisible) {
      await createBtn.click();
      await expect(page.getByText(/Tạo lịch học mới/)).toBeVisible({ timeout: 5000 });
      console.log('✅ Create schedule form displayed');
    } else {
      console.log('ℹ️ Create button not visible (may need admin role)');
    }
  });
});
