import { Locator, Page } from "@playwright/test";

export class RegistrationPage {
    // Thuộc tính
    page: Page;
    titleLoc: Locator;
    usernameLoc: Locator;
    emailLoc: Locator;

    // Thuộc tính page khác
    baseURL: string;
    homeTitleLoc: Locator;
    homeLesson01Loc: Locator;


    // Hàm Tạo
    constructor(page: Page) {
        this.page = page;
        this.titleLoc = page.locator("//h1[@id='self']");
        this.usernameLoc = page.locator("//input[@id='username']");
        this.emailLoc = page.locator("//input[@id='email']");

        this.baseURL = "ht
        this.homeTitleLoc = page.locator("//h1");
        this.homeLesson01Loc = page.locator('//a[@href="01-xpath-register-page.html"]');

    }

    // Methods
    async go() {
        await this.page.goto(this.baseURL);
    }
    async clickLesson01() {
        await this.homeLesson01Loc.click();
    }
    async fillUsername() {

    }
    async fillEmail() {

    }
}