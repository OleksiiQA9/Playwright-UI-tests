import {test, expect} from '@playwright/test'
import { NavigationPage } from '../page-objects/navigation-page'
import { FormLayoutsPage } from '../page-objects/form-layouts-page'
import { DatepickerPage } from '../page-objects/datepicker-page'

test.beforeEach(async ({ page }) => {
    await page.goto('https://playground.bondaracademy.com/pages/iot-dashboard')
})

test('Navigate to form layouts page', async ({ page }) => {
    const navigateTo = new NavigationPage(page)
    await navigateTo.formLayoutsPage()
    await navigateTo.datepickerPage()
    await navigateTo.toasterPage()
    await navigateTo.smartTablePage()
    await navigateTo.tooltipPage()
})

test('Parametrized page object methods', async({ page }) => {
    const navigateTo = new NavigationPage(page)
    const formLayoutsPage = new FormLayoutsPage(page)
    const datepickerPage = new DatepickerPage(page)

    await navigateTo.formLayoutsPage()
    await formLayoutsPage.submitUsingGridForm('oleksii@test.com', 'PassWorD123_$$2q', 'Option 1')
    await formLayoutsPage.submitInlineForm('Oleksii Ustynov', 'oleksii@test.com', false)
    
    await navigateTo.datepickerPage()
    await datepickerPage.selectCommonDatepickerDateFromToday(5)
    await datepickerPage.selectDatepickerWithRangeFromToday(7, 10)
})

