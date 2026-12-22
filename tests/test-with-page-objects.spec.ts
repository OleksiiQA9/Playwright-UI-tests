import {test, expect} from '@playwright/test'
import { NavigationPage } from '../page-objects/navigation-page'

test.beforeEach(async ({ page }) => {
    await page.goto('https://playground.bondaracademy.com/pages/iot-dashboard')
})

test('Navigate to form layouts page', async ({ page }) => {
    const navigateTo = new NavigationPage(page)
    await navigateTo.formLayoutsPage()
    await navigateTo.datePicker()
    await navigateTo.toasterPage()
    await navigateTo.smartTablePage()
    await navigateTo.tooltipPage()
})