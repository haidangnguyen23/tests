import { test, expect } from '@playwright/test';

test.describe('AUTH - Authentication', () => {
    test.beforeEach(async ({ page }, testInfo) => {
        await page.goto('https://pw-practice-dev.playwrightvn.com/wp-admin');
    });

    test('@AUTH_001 - Login fail', async ({ page }) => {
        await test.step('Nhập vào thông tin username, password bị sai', async () => {
            await page.locator("//input[@id='user_login']").fill("Hai Dang");
            await page.locator("//input[@id='user_pass']").fill("12345678");
        });
        await test.step('Click button login', async () => {
            await page.locator("//input[@id='wp-submit']").click();
            expect(page.locator("//div[contains(text(),'Error: The username 353546 is not registered on this site. If you are unsure of your username, try your email address instead.')]"));
        });
    });

    test('@AUTH_002 - Login success', async ({ page }) => {
        await test.step('Nhập vào thông tin username, password đúng', async () => {
            await page.locator("//input[@id='user_login']").fill("betterbytes.academy.admin");
            await page.locator("//input[@id='user_pass']").fill("StrongPass@BetterBytesAcademy");
        });
        await test.step('Click button login', async () => {
            await page.locator("//input[@id='wp-submit']").click();
            await expect(page).toHaveURL(/.*wp-admin/);
            expect(page.locator("//h1[contains(text(),'Dashboard')]"));
            expect(page.locator("//h2[contains(text(),'At a Glance' and 'Activity')]"));
        });
    });
});