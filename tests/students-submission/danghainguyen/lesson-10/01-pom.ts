import { Page, Locator } from '@playwright/test';

export class MaterialBasePage {
    page: Page;

    xpathRegisterPage: string;
    xpathProductPage: string;
    cssTodoPage: string;

    personalNote: Locator;

    constructor(page: Page) {
        this.page = page;

        this.xpathRegisterPage = '';
        this.xpathProductPage = '';
        this.cssTodoPage = '';

        this.personalNote = page.locator('body');
    }

    async openMaterialPage() {
    }

    async gotoPage(pageName: string) {
    }
}

export class RegisterPage extends MaterialBasePage {
    xpathUsername: string;
    xpathEmail: string;
    xpathGenderMale: string;
    xpathGenderFemale: string;

    constructor(page: Page) {
        super(page);

        this.xpathUsername = '';
        this.xpathEmail = '';
        this.xpathGenderMale = '';
        this.xpathGenderFemale = '';
    }

    async fillUsername() {
    }

    async fillEmail() {
    }

    async checkGender(gender: string) {
    }
}