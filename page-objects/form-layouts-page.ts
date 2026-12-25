import { Page } from '@playwright/test'
import { step } from '../helpers/test-step-decorator'
import { HelperBase } from './helper-base'

export class FormLayoutsPage extends HelperBase{

    constructor(page: Page){
        super(page)
    }

    @step
    async submitUsingGridForm(email: string, password: string, optionText: string) {
        const usingTheGridForm = await this.page.locator('nb-card', {hasText: 'Using the Grid'})
        await usingTheGridForm.getByRole('textbox', {name: 'email'}).fill(email)
        await usingTheGridForm.getByRole('textbox', {name: 'password'}).fill(password)
        await usingTheGridForm.getByLabel(optionText).check({force: true})

        await usingTheGridForm.getByRole('button', {name: 'Sign in'}).click()
    }

    /**
     * This method submits inline form with user full name, email and checkbox can be selected
     * @param fullName - Valid test user full name 
     * @param email - Valid test user email
     * @param rememberMeCheckbox - Pass 'true' to select [Remember me] checkbox
     */

    @step
    async submitInlineForm(fullName: string, email: string, rememberMeCheckbox: Boolean) {
        const inlineForm = await this.page.locator('.inline-form-card')
        await inlineForm.getByPlaceholder('Jane Doe').fill(fullName)
        await inlineForm.getByPlaceholder('Email').fill(email)

        if(rememberMeCheckbox){
            await inlineForm.getByRole('checkbox').check({force: true})
        }
        

        await inlineForm.getByRole('button', {name: 'submit'}).click()
    }


}