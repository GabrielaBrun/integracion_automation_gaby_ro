import { Page, Locator } from '@playwright/test';

export class HomePage {

    readonly page: Page;

    readonly ourRoomsTitle: Locator;

    // Single Room
    readonly singleTitle: Locator;
    readonly singleRoomDescription: Locator;
    readonly singleRoomBookNowButton: Locator;

    // Double Room
    readonly doubleTitle: Locator;
    readonly doubleRoomDescription: Locator;
    readonly doubleRoomBookNowButton: Locator;

    // Suite Room
    readonly suiteTitle: Locator;
    readonly suiteRoomDescription: Locator;
    readonly suiteRoomBookNowButton: Locator;

    constructor(page: Page) {

        this.page = page;

        this.ourRoomsTitle = page.getByRole('heading', { name: 'Our Rooms' });

        // Single Room
        this.singleTitle = page.getByRole('heading', { name: 'Single', exact: true });
        this.singleRoomDescription = page.getByText('Aenean porttitor mauris sit');
        this.singleRoomBookNowButton = page.getByRole('link', { name: 'Book now' }).nth(1);

        // Double Room
        this.doubleTitle = page.getByRole('heading', { name: 'Double', exact: true });
        this.doubleRoomDescription = page.getByText('Vestibulum sollicitudin,');
        this.doubleRoomBookNowButton = page.getByRole('link', { name: 'Book now' }).nth(2);

        // Suite Room
        this.suiteTitle = page.getByRole('heading', { name: 'Suite', exact: true });
        this.suiteRoomDescription = page.getByText('Etiam metus metus, fringilla');
        this.suiteRoomBookNowButton = page.getByRole('link', { name: 'Book now' }).nth(3);
    }
    // Navigate to Home
    async navigateToHome() {
        await this.page.goto('https://automationintesting.online/');
    }

    // Single Room
    async clickSingleRoomBookNowButton() {
        await this.singleRoomBookNowButton.click();
    }

    // Double Room
    async clickDoubleRoomBookNowButton() {
        await this.doubleRoomBookNowButton.click();
    }

    // Suite Room
    async clickSuiteRoomBookNowButton() {
        await this.suiteRoomBookNowButton.click();
    }
}


