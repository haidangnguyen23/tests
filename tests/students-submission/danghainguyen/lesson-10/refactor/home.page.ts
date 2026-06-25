import { Locator, Page } from "@playwright/test";

export class HomePage {
    // Thuộc tính
    page: Page;
    baseURL: string;
    titleLoc: Locator;
    lesson01Loc: Locator;
    registerPageTitleLoc: Locator;


    // Hàm Tạo
    constructor(page: Page) {
        this.page = page;
        this.baseURL = "https://material.playwrightvn.com/"
        this.titleLoc = page.locator("//h1");
        this.lesson01Loc = page.locator('//a[@href="01-xpath-register-page.html"]');

        this.registerPageTitleLoc = page.locator("//h1[@id='self']");
    }

    // Methods
    async go() {
        await this.page.goto(this.baseURL);
    }
    async clickLesson01() {
        await this.lesson01Loc.click();
    }
}