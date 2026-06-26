import { test, expect } from '@playwright/test';

test.describe('Login success', () => {
    test('Login success with admin role', async ({ request }) => {
        const baseURL = 'https://material.playwrightvn.com/api/user-management/v1';
        const response = await request.post(`${baseURL}/login.php`, {
            data: {
                email: "admin@example.com",
                password: "password"
            }
        });

        const loginResponseJSON = await response.json();
        const token = loginResponseJSON.data.token;

        const userResponse = await request.get(`${baseURL}/users.php`, {
            headers: {
                'Authorization': `Bearer ${token}`
            }
        });

        const statusCode = response.status();
        expect(statusCode).toBe(200);

        const userResponseJSON = await userResponse.json();
        expect(userResponseJSON.success).toEqual(true);
    });

    test('Login success with user role', async ({ request }) => {
        const baseURL = 'https://material.playwrightvn.com/api/user-management/v1';
        const response = await request.post(`${baseURL}/login.php`, {
            data: {
                email: "john@example.com",
                password: "password"
            }
        });

        const loginResponseJSON = await response.json();
        const token = loginResponseJSON.data.token;

        const userResponse = await request.get(`${baseURL}/users.php`, {
            headers: {
                'Authorization': `Bearer ${token}`
            }
        });

        const statusCode = response.status();
        expect(statusCode).toBe(200);

        const userResponseJSON = await userResponse.json();
        expect(userResponseJSON.success).toEqual(true);
    });
});