import { test, expect } from '@playwright/test';

test.describe('ACCOUNT - Account', () => {
    test.beforeEach(async ({ page }, testInfo) => {
        await page.goto('https://pw-practice-dev.playwrightvn.com/wp-admin');
        await page.locator("//input[@id='user_login']").fill("betterbytes.academy.admin");
        await page.locator("//input[@id='user_pass']").fill("StrongPass@BetterBytesAcademy");
        await page.locator("//input[@id='wp-submit']").click()
        await expect(page).toHaveURL(/.*wp-admin/);
        await page.goto('https://pw-practice-dev.playwrightvn.com/wp-admin/users.php');
        await expect(page.locator("//h1[contains(text(),'Users')]")).toBeVisible();
        await expect(page.locator("//a[text()='Add User']")).toBeEnabled();
        await page.locator("//a[text()='Add User']").click();
        await page.locator("//input[@id='user_login']").fill("K23_Dang");
        await page.locator("//input[@id='email']").fill("haidangmk1997@gmail.com");
        await page.locator("//input[@id='first_name']").fill("K23");
        await page.locator("//input[@id='last_name']").fill("Dang");
        await page.locator("//input[@id='pass1']").fill("HAzsw123456@");
    });
    test.afterEach(async ({ page }, testInfo) => {
        await page.goto('https://pw-practice-dev.playwrightvn.com/wp-admin');
        await page.locator("//input[@id='user_login']").fill("betterbytes.academy.admin");
        await page.locator("//input[@id='user_pass']").fill("StrongPass@BetterBytesAcademy");
        await page.locator("//div[contains(text(),'Users')]").click();
        await page.locator("//input[@id='user-search-input']").fill("K23_Dang");
        await page.locator("//input[@id='search-submit']").click();
        await page.locator("//td[@class='username column-username has-row-actions column-primary']").hover();
        await page.locator("//span[@class='delete']").click();
    });

    test('@ACC_001 - Create account with editor permission', async ({ page }) => {
        await test.step('Thực hiện thêm mới user với role Editor', async () => {
            await page.locator("//td[@id='role]").selectOption({ value: 'Editor' });
            expect(page.locator("//p[contains(text(),'New user created.')]"))
        });
        await test.step('Thực hiện đăng xuất và đăng nhập lại với user name vừa tạo', async () => {
            await page.locator("//span[contains(text(),'Better Bytes Academy Admin')]").hover();
            await page.locator("//span[contains(text(),'Log Out')]").click();
            await page.locator("//input[@id='user_login']").fill("betterbytes.academy.admin");
            await page.locator("//input[@id='user_pass']").fill("StrongPass@BetterBytesAcademy");
            expect(page.locator("//li[contains(text(),'Dasboard' and 'Posts' and 'Media' and 'Pages' and 'Comments' and 'Profile' and 'Tools')]")).toBeVisible();
            expect(page.locator("//li[contains(text(),'Appearance' and 'Uses' and 'Media' and 'Plugins')]")).toBeHidden();
        });
    });
});