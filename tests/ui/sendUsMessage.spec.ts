import { test, expect } from '@playwright/test';
import { HomePage } from '../../src/pages/HomePage';
import { SendUsAMessage } from '../../src/pages/SendUsAMessagePage';

test.describe('Test de Home Page', () => {

    let homePage: HomePage;
    let sendUsAMessage: SendUsAMessage;

    test.beforeEach(async ({ page }) => {

        homePage = new HomePage(page);
        sendUsAMessage = new SendUsAMessage(page);

        await homePage.navigateToHome();

    });

    test('TC1: Ingresar a la página principal', async ({ page }) => {

        await test.step('Validar URL de la página principal', async () => {

            await expect(page).toHaveURL('/');

        });

        await test.step('Validar visualización de Our Rooms', async () => {

            await expect(
                page.getByRole('heading', { name: 'Our Rooms', exact: true })
            ).toBeVisible({ timeout: 15000 });

        });

    });

    test('TC2: Validar visualización del botón Check Availability', async ({ page }) => {

        await test.step('Validar botón Check Availability', async () => {

            await expect(page.getByRole('button', { name: 'Check Availability' })).toBeVisible();

        });

    });

});