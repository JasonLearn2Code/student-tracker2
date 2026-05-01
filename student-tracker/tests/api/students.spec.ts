import { test, expect } from '@playwright/test';

const BASE_URL = 'http://localhost:3000';

test.describe('API /api/students', () => {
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
    const res = await request.get(`${BASE_URL}/api/students`);
    expect(res.status()).toBe(401);
  });

  test('GET with valid auth should return 200 with students array', async ({ request }) => {
    const res = await request.get(`${BASE_URL}/api/students`, {
      headers: { authorization: `Bearer ${accessToken}` }
    });
    expect(res.status()).toBe(200);
    const body = await res.json();
    expect(body.success).toBe(true);
    expect(Array.isArray(body.students)).toBe(true);
  });

  test('POST without auth should return 401', async ({ request }) => {
    const res = await request.post(`${BASE_URL}/api/students`, {
      data: { name: 'Test Student' }
    });
    expect(res.status()).toBe(401);
  });

  test('POST with missing name should return 400', async ({ request }) => {
    const res = await request.post(`${BASE_URL}/api/students`, {
      headers: { authorization: `Bearer ${accessToken}` },
      data: { date_of_birth: '2010-01-01' }
    });
    expect(res.status()).toBe(400);
    const body = await res.json();
    expect(body.error).toContain('Tên học viên là bắt buộc');
  });

  test('POST with valid data should succeed', async ({ request }) => {
    // Get a family_id first
    const famRes = await request.get(`${BASE_URL}/api/families`, {
      headers: { authorization: `Bearer ${accessToken}` }
    });
    const famBody = await famRes.json();
    const familyId = famBody.families?.[0]?.id || null;

    const res = await request.post(`${BASE_URL}/api/students`, {
      headers: { authorization: `Bearer ${accessToken}` },
      data: { name: `Test Student ${Date.now()}`, date_of_birth: '2010-01-01', gender: 'male', family_id: familyId }
    });
    expect(res.status()).toBe(200);
    const body = await res.json();
    expect(body.success).toBe(true);
    expect(body.student).toBeTruthy();
  });

  test('PUT without id should return 400', async ({ request }) => {
    const res = await request.put(`${BASE_URL}/api/students`, {
      headers: { authorization: `Bearer ${accessToken}` },
      data: { name: 'Updated Name' }
    });
    expect(res.status()).toBe(400);
  });

  test('PUT with valid data should succeed', async ({ request }) => {
    // Get family_id first
    const famRes = await request.get(`${BASE_URL}/api/families`, {
      headers: { authorization: `Bearer ${accessToken}` }
    });
    const famBody = await famRes.json();
    const familyId = famBody.families?.[0]?.id || null;

    // Create a student in this family
    const createRes = await request.post(`${BASE_URL}/api/students`, {
      headers: { authorization: `Bearer ${accessToken}` },
      data: { name: `Student to Update ${Date.now()}`, family_id: familyId }
    });
    const createBody = await createRes.json();
    const studentId = createBody.student.id;

    const res = await request.put(`${BASE_URL}/api/students?id=${studentId}`, {
      headers: { authorization: `Bearer ${accessToken}` },
      data: { name: 'Updated Student Name', notes: 'Test notes' }
    });
    expect(res.status()).toBe(200);
    const body = await res.json();
    expect(body.success).toBe(true);
    expect(body.student.name).toBe('Updated Student Name');
  });

  test('DELETE without id should return 400', async ({ request }) => {
    const res = await request.delete(`${BASE_URL}/api/students`, {
      headers: { authorization: `Bearer ${accessToken}` }
    });
    expect(res.status()).toBe(400);
  });

  test('DELETE with valid id should succeed', async ({ request }) => {
    // Get family_id first
    const famRes = await request.get(`${BASE_URL}/api/families`, {
      headers: { authorization: `Bearer ${accessToken}` }
    });
    const famBody = await famRes.json();
    const familyId = famBody.families?.[0]?.id || null;

    // Create a student in this family
    const createRes = await request.post(`${BASE_URL}/api/students`, {
      headers: { authorization: `Bearer ${accessToken}` },
      data: { name: `Student to Delete ${Date.now()}`, family_id: familyId }
    });
    const createBody = await createRes.json();
    const studentId = createBody.student.id;

    const res = await request.delete(`${BASE_URL}/api/students?id=${studentId}`, {
      headers: { authorization: `Bearer ${accessToken}` }
    });
    expect(res.status()).toBe(200);
    const body = await res.json();
    expect(body.success).toBe(true);
  });
});
