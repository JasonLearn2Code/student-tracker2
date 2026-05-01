import { test, expect } from '@playwright/test';

const BASE_URL = 'http://localhost:3000';

test.describe('API /api/users', () => {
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

  test('POST without auth should return 401', async ({ request }) => {
    const res = await request.post(`${BASE_URL}/api/users`, {
      data: { email: 'test@example.com', role: 'nguoi_chia_se' }
    });
    expect(res.status()).toBe(401);
  });

  test('POST with invalid auth should return 401', async ({ request }) => {
    const res = await request.post(`${BASE_URL}/api/users`, {
      headers: { authorization: 'Bearer invalid-token' },
      data: { email: 'test@example.com', role: 'nguoi_chia_se' }
    });
    expect(res.status()).toBe(401);
  });

  test('POST with missing email should return 400', async ({ request }) => {
    console.log('Using token (first 20 chars):', accessToken?.substring(0, 20));
    const res = await request.post(`${BASE_URL}/api/users`, {
      headers: { authorization: `Bearer ${accessToken}` },
      data: { role: 'nguoi_chia_se' }
    });
    console.log('Response status:', res.status());
    expect(res.status()).toBe(400);
    const body = await res.json();
    console.log('Response body:', JSON.stringify(body));
    expect(body.error).toContain('Email and role are required');
  });

  test('POST with missing role should return 400', async ({ request }) => {
    const res = await request.post(`${BASE_URL}/api/users`, {
      headers: { authorization: `Bearer ${accessToken}` },
      data: { email: 'test@example.com' }
    });
    expect(res.status()).toBe(400);
    const body = await res.json();
    expect(body.error).toContain('Email and role are required');
  });

  test('POST with invalid role should return 400', async ({ request }) => {
    const res = await request.post(`${BASE_URL}/api/users`, {
      headers: { authorization: `Bearer ${accessToken}` },
      data: { email: 'test@example.com', role: 'invalid_role' }
    });
    expect(res.status()).toBe(400);
    const body = await res.json();
    expect(body.error).toContain('Invalid role');
  });

  test('POST with valid data should succeed', async ({ request }) => {
    const randomEmail = `test${Date.now()}@example.com`;
    const res = await request.post(`${BASE_URL}/api/users`, {
      headers: { authorization: `Bearer ${accessToken}` },
      data: { email: randomEmail, role: 'nguoi_chia_se' }
    });
    expect(res.status()).toBe(200);
    const body = await res.json();
    expect(body.success).toBe(true);
    expect(body.user).toBeTruthy();
    expect(body.user.email).toBe(randomEmail);
    expect(body.temporary_password).toBeTruthy();
  });
});
