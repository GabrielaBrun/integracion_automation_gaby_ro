import { Page, Locator } from "@playwright/test";

export class SendUsAMessage {

    readonly page: Page;
    readonly nameInput: Locator;
    readonly emailInput: Locator;
    readonly phoneInput: Locator;
    readonly subjectInput: Locator;
    readonly messageInput: Locator;
    readonly submitButton: Locator;

    constructor(page: Page) {

        this.page = page;
        this.nameInput = page.getByTestId('ContactName');
        this.emailInput = page.getByTestId('ContactEmail');
        this.phoneInput = page.getByTestId('ContactPhone');
        this.subjectInput = page.getByTestId('ContactSubject');
        this.messageInput = page.getByTestId('ContactDescription');
        this.submitButton = page.getByRole('button', { name: 'Submit' });

    }

    async fillName(name: string) {
        await this.nameInput.fill(name);
    }

    async fillEmail(email: string) {
        await this.emailInput.fill(email);
    }

    async fillPhone(phone: string) {
        await this.phoneInput.fill(phone);
    }

    async fillSubject(subject: string) {
        await this.subjectInput.fill(subject);
    }

    async fillMessage(message: string) {
        await this.messageInput.fill(message);
    }

    async clickSubmit() {
        await this.submitButton.click();
    }

}