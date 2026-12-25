import { test } from '@playwright/test'
import { PageManager } from '../page-objects/page-manager'

test.beforeEach(async ({ page }) => {
    await page.goto('https://playground.bondaracademy.com/pages/iot-dashboard')
})

test('Navigate to form layouts page', async ({ page }) => {
    const pom = new PageManager(page)
    await pom.navigateTo.formLayoutsPage()
    await pom.navigateTo.datepickerPage()
    await pom.navigateTo.toasterPage()
    await pom.navigateTo.smartTablePage()
    await pom.navigateTo.tooltipPage()
})

test('Parametrized page object methods', async({ page }) => {
    const pom = new PageManager(page)

    await pom.navigateTo.formLayoutsPage()
    await pom.formLayoutsPage.submitUsingGridForm('oleksii@test.com', 'PassWorD123_$$2q', 'Option 1')
    await pom.formLayoutsPage.submitInlineForm('Oleksii Ustynov', 'oleksii@test.com', false)
    
    await pom.navigateTo.datepickerPage()
    await pom.datepickerPage.selectCommonDatepickerDateFromToday(5)
    await pom.datepickerPage.selectDatepickerWithRangeFromToday(7, 10)

})

