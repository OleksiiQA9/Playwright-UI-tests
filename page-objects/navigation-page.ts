import { Page } from '@playwright/test'

export class NavigationPage {

    private readonly page: Page

    constructor(page: Page) {
        this.page = page
    }

    async formLayoutsPage() {
        await this.selectGroupMenuItem('Forms')
        await this.page.getByRole('link', { name: 'Form Layouts' }).click()
    }

    async datepickerPage() {
        await this.selectGroupMenuItem('Forms')
        await this.page.getByRole('link', { name: 'Datepicker' }).click()
    }

    async toasterPage() {
        await this.selectGroupMenuItem('Modal & Overlays')
        await this.page.getByRole('link', { name: 'Toastr' }).click()
    }

    async tooltipPage() {
        await this.selectGroupMenuItem('Modal & Overlays')
        await this.page.getByRole('link', { name: 'Tooltip' }).click()
    }

    async smartTablePage() {
        await this.selectGroupMenuItem('Tables & Data')
        await this.page.getByText('Smart Table').click()
    }

    private async selectGroupMenuItem(groupMenuTitle: string){
        const groupMenuItem = this.page.getByTitle(groupMenuTitle)
        const expandedState = await groupMenuItem.getAttribute('aria-expanded')

        if(expandedState == 'false'){
            await groupMenuItem.click()
        }
    }

}