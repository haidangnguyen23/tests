import { test, expect } from '@playwright/test';
import { RegistrationPage } from './user-registration.page';

test("Go to home page", async ({ page }) => {
    const registerPage = new RegistrationPage(page);

    await test.step('B1: di den trang chu, click bai 1', async () => {


        await registerPage.go();
        await expect(registerPage.homeLesson01Loc).toBeVisible();

        await registerPage.clickLesson01();
        await expect(registerPage.titleLoc).toBeVisible();

    });
});