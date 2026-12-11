import { test, expect } from '@playwright/test'
import { HomePage } from '../../src/pages/HomePage'

test.describe('Test de Home page', () => {

    test('TC1: Ingresar a la página principal.', async ({ page }) => {
        const homePage = new HomePage(page);

        await test.step('Ir a la HomePage', async () => {
            await homePage.navigateToHome()
        })
        await expect(page).toHaveURL('/')

    })

})

test.describe('Test Sección Our Rooms', () => {



    test('TC2 Verificar la sección Our Rooms.', async ({ page }) => {
        const homePage = new HomePage(page);

        await test.step('1.Ir a la pagina principal', async () => {
            await homePage.navigateToHome()
        })

        await test.step('2. Verificar titulo "Our Rooms"', async () => {
            await expect(homePage.ourRoomsTitle).toBeVisible();
            await expect(homePage.ourRoomsTitle).toHaveText('Our Rooms');
        })

    })


    test('TC3: Verificar elementos de la card "Single"', async ({ page }) => {
        const homePage = new HomePage(page);

        await test.step('1.Ir a la pagina principal', async () => {
            await homePage.navigateToHome()
        })
        await test.step('2. Verificar titulo "single"', async () => {
            await expect(homePage.singleTitle).toHaveText("Single");
            await expect(homePage.singleTitle).toBeVisible()
        })

        await test.step('3. Verificar descripcion de la card "Single"', async () => {
            await expect(homePage.singleRoomDescription).toBeVisible()
        })

        await test.step('4. Verificar presencia del botón "book now" de la card "single"', async () => {
            await expect(homePage.singleRoomBookNowButton).toBeEnabled()
            await expect(homePage.singleRoomBookNowButton).toBeVisible();
        })


    })
    test('TC4: Verificar funcionamiento del botón "Book now" de la card Single', async ({ page }) => {
        const homePage = new HomePage(page);

        await test.step('1. Ir a la página principal', async () => {
            await homePage.navigateToHome();
        });

        await test.step('2. Hacer clic en el botón "Book now" de Single', async () => {
            await homePage.clickSingleRoomBookNowButton();
        });

        await test.step('3. Verificar redirección a la página de reserva', async () => {
            await expect(page).toHaveURL(/\/reservation\/1\?/);
        });
    });
    test('TC5:Verificar elementos de la card "Double"', async ({ page }) => {
        const homePage = new HomePage(page);

        await test.step('1. Ir a la pagina principal', async () => {
            await homePage.navigateToHome()
        })
        await test.step('2.Verificar titulo "double" ', async () => {
            await expect(homePage.doubleTitle).toHaveText("Double")
            await expect(homePage.doubleTitle).toBeVisible()
        })
        await test.step('3."Verificar descripcion de la card "double"', async () => {
            await expect(homePage.doubleRoomDescription).toBeVisible()

        })

        await test.step('4.Verificar presencia del botón "book now" de la card "double"', async () => {
            await expect(homePage.doubleRoomBookNowButton).toBeEnabled()
        })


    })

    test('TC6: Verificar elementos de la card "Suite"', async ({ page }) => {

    const homePage = new HomePage(page);

    await test.step('1. Ir a la página principal', async () => {
        await homePage.navigateToHome()
    })

    await test.step('2. Verificar título "Suite"', async () => {
        await expect(homePage.suiteTitle).toHaveText("Suite")
        await expect(homePage.suiteTitle).toBeVisible()
    })

    await test.step('3. Verificar descripción de la card "Suite"', async () => {
        await expect(homePage.suiteRoomDescription).toBeVisible()
    })

    await test.step('4. Verificar botón "Book now" de la card "Suite"', async () => {
        await expect(homePage.suiteRoomBookNowButton).toBeVisible()
        await expect(homePage.suiteRoomBookNowButton).toBeEnabled()
    })

})


})


