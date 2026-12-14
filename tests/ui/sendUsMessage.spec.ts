import { test, expect } from '@playwright/test'
import { HomePage } from '../../src/pages/HomePage'

test.describe('Test de Home page', () => {

    test('TC1: Ingresar a la página principal.', async ({ page }) => {
        const homePage = new HomePage(page);

        await test.step('Ir a la HomePage', async () => {
            await homePage.navigateToHome()
        })
        await expect(page).toHaveURL('https://automationintesting.online/')

        await expect(
    page.getByRole('heading', { name: 'Our Rooms', exact: true })
).toBeVisible({ timeout: 15000 });

    })

})