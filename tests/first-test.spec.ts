import { test, expect } from '@playwright/test';


test.beforeEach(async ({page}) => {
    await page.goto('https://playground.bondaracademy.com/')
    await page.getByText('Forms').click()
    await page.getByText('Form Layout').click()
})


test('Locator syntax rules', async ({ page }) => {
    // find by Tag
    page.locator('input')

    // find by ID
    page.locator('#inputEmail1')

    // find by class value
    page.locator('.shape-rectangle')

    // find by attribute
    page.locator('[placeholder="Email"]')

    // find by full class value
    page.locator('[class="input-full-width size-medium status-basic shape-rectangle nb-transition"]')

    // find by several selectors
    page.locator('input[placeholder="Email"].shape-rectangle')

    // Xpath (NOT RECOMMENDED!)
    page.locator('//*[@id="inputEmail"]')

    // find by partial text match
    page.locator(':text{"Using"}')

    // find by xact text match
    page.locator(':text-id{"Using the Grid"}')
})


// User-oriented locators
test('User-visible locators',  async({ page }) => {
    await page.getByRole('button', {name: 'Sign in'}).first().click()
    await page.getByRole('textbox', {name: 'Email'}).first().fill('test@test.com')

    await page.getByLabel('Email').first().fill('test@test.com')

    await page.getByPlaceholder('Jane Doe').fill('Oleksii Ustynov')

    await page.getByText('Submit').first().click()

    await page.getByTestId('inputEmail1').fill('test@test.com')

    await page.getByTitle('IoT Dashboard').click()
})

// Child locators (Build the chain)
test('Child locators', async({ page }) => {
    await page.locator('nb-card').locator('nb-radio-group').locator(':text-is("Option 1")').click()
    await page.locator('nb-card nb-radio-group :text-is("Option 2")').click()

    await page.locator('nb-card').getByRole('button', {name: 'Sign in'}).first().click()

    await page.locator('nb-card').nth(3).getByRole('button').click()
})

// Parent locators
test('Parent locators', async({ page }) => {
    await page.locator('nb-card', {hasText: "Using the Grid"}).getByRole('button').click()
    await page.locator('nb-card', {has: page.locator('#inputEmail1')}).getByRole('textbox', {name: 'Email'}).fill('test@test.com')

    await page.locator('nb-card').filter({hasText: "Form without labels"}).getByPlaceholder('Recipients').fill('Some recipient')

    await page.locator('nb-card')
        .filter({has: page.locator('nb-checkbox')})
        .filter({hasText: "Sign in"})
        .getByLabel("Email")
        .fill('test@test.com')

    await page.getByText('Using the Grid').locator('..').getByRole('button').click()
})


// Reusing locators using variables
test('Reusing locators', async ({ page }) => {
    const basicForm = page.locator('nb-card', { hasText: "Basic form" })

    await basicForm.getByLabel('Email address').fill('test@test.com')
    await basicForm.getByPlaceholder('Password').fill('PassWord123$')
    await basicForm.locator('nb-checkbox').click()
    await basicForm.getByRole('button', {name: 'Submit'}).click()

    await expect(basicForm.getByLabel('Email address')).toHaveValue('test@test.com')
})


// Extract the values from elements
test('Extracting values', async ({ page }) => {
    //extract the text
    const basicForm = page.locator('nb-card', {hasText: 'Basic form'})
    const submitButtonText = await basicForm.getByRole('button', {name: 'Submit'}).textContent()
    expect(submitButtonText).toEqual('Submit')

    //extract text values
    const allRadioButtonValues= await page.locator('nb-radio').allTextContents()
    expect(allRadioButtonValues).toContain('Option 1')

    //extract input field value
    const emailField = basicForm.getByRole('textbox', {name: 'Email'})
    await emailField.fill('test@test.com')
    const emailFieldValue = await emailField.inputValue()

    //extract attribute value
    const emailPlaceholder = await emailField.getAttribute('placeholder')
    console.log(emailPlaceholder)

})


// Assertions

test('Assertions', async({ page }) => {
    const basicFormButtonElement = page.locator('nb-card', {hasText: 'Basic form'}).getByRole('button', {name: 'Submit'})


    //Generic assertions
    const value = 5
    expect(value).toEqual(5)

    const submitButtonText = await basicFormButtonElement.textContent()
    expect(submitButtonText).toEqual('Submit')

    //Locator assertion
    expect(basicFormButtonElement).toHaveText('Submit')

    //Soft assertion
    await expect.soft(basicFormButtonElement).toHaveText('Submit')

    await basicFormButtonElement.click()
})

test('Generated test', async ({ page }) => {
   await page.getByRole('textbox', { name: 'Email address' }).fill('test@test.com')
})