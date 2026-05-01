import { test, expect } from '@playwright/test';

const BASE_URL = 'http://localhost:3000';

test.describe('API /api/schedules', () => {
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
    const res = await request.get(`${BASE_URL}/api/schedules?type=list`);
    expect(res.status()).toBe(401);
  });

  test('GET with invalid type should return 400', async ({ request }) => {
    const res = await request.get(`${BASE_URL}/api/schedules?type=invalid`, {
      headers: { authorization: `Bearer ${accessToken}` }
    });
    expect(res.status()).toBe(400);
    const body = await res.json();
    expect(body.error).toContain('Invalid type');
  });

  test('GET with valid type should return 200', async ({ request }) => {
    const res = await request.get(`${BASE_URL}/api/schedules?type=list`, {
      headers: { authorization: `Bearer ${accessToken}` }
    });
    expect(res.status()).toBe(200);
    const body = await res.json();
    expect(body.success).toBe(true);
    expect(Array.isArray(body.schedules)).toBe(true);
  });

  test('POST without auth should return 401', async ({ request }) => {
    const res = await request.post(`${BASE_URL}/api/schedules`, {
      data: { type: 'schedule', group_id: 'some-id', scheduled_at: '2026-06-01T10:00' }
    });
    expect(res.status()).toBe(401);
  });

  test('POST with missing data should return 400', async ({ request }) => {
    const res = await request.post(`${BASE_URL}/api/schedules`, {
      headers: { authorization: `Bearer ${accessToken}` },
      data: { type: 'schedule' } // missing group_id and scheduled_at
    });
    expect(res.status()).toBe(400);
    const body = await res.json();
    expect(body.error).toContain('Thiếu thông tin');
  });

  test('POST schedule with valid data should succeed', async ({ request }) => {
    // Get a valid group
    const groupsRes = await request.get(`${BASE_URL}/api/programs?type=groups`, {
      headers: { authorization: `Bearer ${accessToken}` }
    });
    const groupsBody = await groupsRes.json();
    let groupId = groupsBody.groups?.[0]?.id;

    // If no groups, create one
    if (!groupId) {
      const createRes = await request.post(`${BASE_URL}/api/programs`, {
        headers: { authorization: `Bearer ${accessToken}` },
        data: { type: 'group', name: `Test Group ${Date.now()}` }
      });
      const createBody = await createRes.json();
      groupId = createBody.group?.id;
    }

    expect(groupId).toBeTruthy();

    const res = await request.post(`${BASE_URL}/api/schedules`, {
      headers: { authorization: `Bearer ${accessToken}` },
      data: {
        type: 'schedule',
        group_id: groupId,
        scheduled_at: new Date(Date.now() + 172800000).toISOString(),
        duration_minutes: 60
      }
    });
    expect(res.status()).toBe(200);
    const body = await res.json();
    expect(body.success).toBe(true);
    expect(body.schedule).toBeTruthy();
  });

  test('PUT without id should return 400', async ({ request }) => {
    const res = await request.put(`${BASE_URL}/api/schedules`, {
      headers: { authorization: `Bearer ${accessToken}` },
      data: { duration_minutes: 90 }
    });
    expect(res.status()).toBe(400);
  });

  test('PUT with invalid duration should return 400', async ({ request }) => {
    const res = await request.put(`${BASE_URL}/api/schedules?id=some-id`, {
      headers: { authorization: `Bearer ${accessToken}` },
      data: { duration_minutes: 500 }
    });
    expect(res.status()).toBe(400);
    const body = await res.json();
    expect(body.error).toContain('không hợp lệ');
  });

  test('DELETE without id should return 400', async ({ request }) => {
    const res = await request.delete(`${BASE_URL}/api/schedules`, {
      headers: { authorization: `Bearer ${accessToken}` }
    });
    expect(res.status()).toBe(400);
  });
});
