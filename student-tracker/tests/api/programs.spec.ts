import { test, expect } from '@playwright/test';

const BASE_URL = 'http://localhost:3000';

test.describe('API /api/programs', () => {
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
    const res = await request.get(`${BASE_URL}/api/programs?type=programs`);
    expect(res.status()).toBe(401);
  });

  test('GET with invalid type should return 400', async ({ request }) => {
    const res = await request.get(`${BASE_URL}/api/programs?type=invalid`, {
      headers: { authorization: `Bearer ${accessToken}` }
    });
    expect(res.status()).toBe(400);
    const body = await res.json();
    expect(body.error).toContain('Invalid type');
  });

  test('GET programs with valid auth should return 200', async ({ request }) => {
    const res = await request.get(`${BASE_URL}/api/programs?type=programs`, {
      headers: { authorization: `Bearer ${accessToken}` }
    });
    expect(res.status()).toBe(200);
    const body = await res.json();
    expect(body.success).toBe(true);
    expect(Array.isArray(body.programs)).toBe(true);
  });

  test('GET groups with valid auth should return 200', async ({ request }) => {
    const res = await request.get(`${BASE_URL}/api/programs?type=groups`, {
      headers: { authorization: `Bearer ${accessToken}` }
    });
    expect(res.status()).toBe(200);
    const body = await res.json();
    expect(body.success).toBe(true);
    expect(Array.isArray(body.groups)).toBe(true);
  });

  test('POST without auth should return 401', async ({ request }) => {
    const res = await request.post(`${BASE_URL}/api/programs`, {
      data: { type: 'program', name: 'Test Program' }
    });
    expect(res.status()).toBe(401);
  });

  test('POST with missing name should return 400', async ({ request }) => {
    const res = await request.post(`${BASE_URL}/api/programs`, {
      headers: { authorization: `Bearer ${accessToken}` },
      data: { type: 'program' } // missing name
    });
    expect(res.status()).toBe(400);
    const body = await res.json();
    expect(body.error).toContain('Tên chương trình là bắt buộc');
  });

  test('POST program with valid data should succeed', async ({ request }) => {
    const res = await request.post(`${BASE_URL}/api/programs`, {
      headers: { authorization: `Bearer ${accessToken}` },
      data: { type: 'program', name: `Test Program ${Date.now()}` }
    });
    expect(res.status()).toBe(200);
    const body = await res.json();
    expect(body.success).toBe(true);
    expect(body.program).toBeTruthy();
  });

  test('POST topic with missing data should return 400', async ({ request }) => {
    const res = await request.post(`${BASE_URL}/api/programs`, {
      headers: { authorization: `Bearer ${accessToken}` },
      data: { type: 'topic' } // missing program_id and title
    });
    expect(res.status()).toBe(400);
    const body = await res.json();
    expect(body.error).toContain('Thiếu thông tin');
  });

  test('POST group with missing name should return 400', async ({ request }) => {
    const res = await request.post(`${BASE_URL}/api/programs`, {
      headers: { authorization: `Bearer ${accessToken}` },
      data: { type: 'group' } // missing name
    });
    expect(res.status()).toBe(400);
    const body = await res.json();
    expect(body.error).toContain('Tên nhóm là bắt buộc');
  });

  test('DELETE without type should return 400', async ({ request }) => {
    const res = await request.delete(`${BASE_URL}/api/programs?id=some-id`, {
      headers: { authorization: `Bearer ${accessToken}` }
    });
    expect(res.status()).toBe(400);
  });

  test('DELETE without id should return 400', async ({ request }) => {
    const res = await request.delete(`${BASE_URL}/api/programs?type=program`, {
      headers: { authorization: `Bearer ${accessToken}` }
    });
    expect(res.status()).toBe(400);
  });
});
