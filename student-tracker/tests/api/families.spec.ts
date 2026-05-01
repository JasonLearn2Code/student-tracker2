import { test, expect } from '@playwright/test';

const BASE_URL = 'http://localhost:3000';

test.describe('API /api/families', () => {
  let accessToken: string;

  test.beforeAll(async ({ browser }) => {
    const page = await browser.newPage();
    await page.goto(`${BASE_URL}/login`);
    await page.waitForLoadState('networkidle');
    await page.fill('#email', 'nguyensyha89@gmail.com');
    await page.fill('#password', 'Tritue@2020');
    await page.click('button[type="submit"]');
    await page.waitForTimeout(3000);

    // Get access token from cookies
    const cookies = await page.context().cookies();
    console.log('Cookie count:', cookies.length);
    for (const c of cookies) {
      console.log('Cookie:', c.name);
    }

    const supabaseCookie = cookies.find(c => c.name.includes('auth-token'));
    if (supabaseCookie) {
      try {
        const value = supabaseCookie.value.replace('base64-', '');
        const decoded = JSON.parse(atob(value));
        accessToken = decoded?.access_token || decoded?.session?.access_token || '';
        console.log('Token found:', accessToken ? 'YES' : 'NO');
      } catch (e: any) {
        console.error('Parse error:', e.message);
      }
    }

    await page.close();
  }, 60000);

  test('GET without auth should return 401', async ({ request }) => {
    const res = await request.get(`${BASE_URL}/api/families`);
    expect(res.status()).toBe(401);
  });

  test('GET with invalid auth should return 401', async ({ request }) => {
    const res = await request.get(`${BASE_URL}/api/families`, {
      headers: { authorization: 'Bearer invalid-token' }
    });
    expect(res.status()).toBe(401);
  });

  test('GET with valid auth should return 200 with families array', async ({ request }) => {
    const res = await request.get(`${BASE_URL}/api/families`, {
      headers: { authorization: `Bearer ${accessToken}` }
    });
    expect(res.status()).toBe(200);
    const body = await res.json();
    expect(body.success).toBe(true);
    expect(Array.isArray(body.families)).toBe(true);
  });

  test('POST without auth should return 401', async ({ request }) => {
    const res = await request.post(`${BASE_URL}/api/families`, {
      data: { name: 'Test Family' }
    });
    expect(res.status()).toBe(401);
  });

  test('POST with missing name should return 400', async ({ request }) => {
    const res = await request.post(`${BASE_URL}/api/families`, {
      headers: { authorization: `Bearer ${accessToken}` },
      data: { description: 'No name provided' }
    });
    expect(res.status()).toBe(400);
    const body = await res.json();
    expect(body.error).toContain('Tên gia đình là bắt buộc');
  });

  test('POST with valid data should succeed', async ({ request }) => {
    const res = await request.post(`${BASE_URL}/api/families`, {
      headers: { authorization: `Bearer ${accessToken}` },
      data: { name: `Test Family ${Date.now()}`, phone: '0123456789', address: 'Test Address' }
    });
    expect(res.status()).toBe(200);
    const body = await res.json();
    expect(body.success).toBe(true);
    expect(body.family).toBeTruthy();
    expect(body.family.name).toBeTruthy();
  });
});
