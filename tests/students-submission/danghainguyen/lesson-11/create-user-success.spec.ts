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

        // const loginResponseJSON = await response.json();
        // const token = loginResponseJSON.data.token;

        // const userResponse = await request.get(`${baseURL}/users.php`, {
        //     headers: {
        //         'Authorization': `Bearer ${token}`
        //     }
        // });

        const statusCode = response.status();
        expect(statusCode).toBe(200);
    });
    test('Create user', async ({ request }) => {
        const baseURL = 'https://material.playwrightvn.com/api/user-management/v1';
        const response = await request.post(`${baseURL}/users.php`, {
            data: {
                "name": "New User",
                "email": "newuser12@example.com",
                "password": "password",
                "facebook": "https://facebook.com/newuser",
                "avatar": "https://i.pravatar.cc/150?img=20",
                "hobbies": "Reading, Coding",
                "role": "user"
            }
        });


        const statusCode = response.status();
        expect(statusCode).toBe(201);

        const responseJSON = await response.json();
        expect(responseJSON.success).toEqual(true);
    });
});