import { test, expect } from '@playwright/test';

// fixture
test.describe("Todo app API suites", async () => {
    test('Test API get list todo', async ({ request }) => {
        const response = await request.get('https://material.playwrightvn.com/api/todo-app/v1/todos.php');

        const statusCode = response.status();
        expect(statusCode).toBe(200);
        console.log(statusCode);
    });

    test('Test API to create todo', async ({ request }) => {
        const response = await request.post(
            'https://material.playwrightvn.com/api/todo-app/v1/todo.php',
            {
                data: {
                    title: "Complete project documentation",
                    description: "Write comprehensive docs for the API",
                    status: "pending",
                    priority: "high",
                    due_date: "2025-10-25T17:00:00",
                    user_id: 1,
                },
            }
        );
        const statusCode = response.status();
        expect(statusCode).toBe(201);

        const responseJSON = await response.json();
        expect(responseJSON.success).toEqual(true);
    });
});





test.describe("Product catalog suites", async () => {
    test('Test API get list product', async ({ request }) => {
        const response = await request.get('https://material.playwrightvn.com/api/product-catalog/v1/products.php');

        const statusCode = response.status();
        expect(statusCode).toBe(200);

        const responseJSON = await response.json();
        expect(responseJSON.success).toEqual(true);
    });
});