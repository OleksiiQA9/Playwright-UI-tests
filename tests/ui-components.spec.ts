import {test, expect} from '@playwright/test'

test.beforeEach(async ({ page }) => {
   await page.goto('https://playground.bondaracademy.com/pages/iot-dashboard')

})


test.describe('Form Layouts page', () => {

    test.beforeEach(async ({ page }) => {
        await page.getByRole('link', {name: 'Forms'}).click()
        await page.getByRole('link', {name: 'Form Layouts'}).click()
    })

    test('Input fields', async ({ page }) => {
        const usingTheGridEmailInput = page.locator('nb-card').filter({hasText: 'Using the Grid'}).getByRole('textbox', {name: 'Email'})
        await usingTheGridEmailInput.fill('test@test.com')
        await usingTheGridEmailInput.clear()
        await usingTheGridEmailInput.pressSequentially('test2@test.com', { delay: 250 })

        //extract the value
        const inputValue = usingTheGridEmailInput.inputValue()

        //assertions > searching by text
        await expect(usingTheGridEmailInput).toHaveValue('test2@test.com')
        await expect(usingTheGridEmailInput).toHaveValue(/test.com/)
    })

    test('Radio buttons', async ({ page }) => {
        const usingTheGridForm = page.locator('nb-card', {hasText: 'Using the Grid'})

        await usingTheGridForm.getByLabel('Option 1').check({force: true})
        await usingTheGridForm.getByRole('radio', {name: 'Option 2'}).check({force: true})

        await expect(usingTheGridForm.getByLabel('Option 1')).not.toBeChecked()
        await expect(usingTheGridForm.getByRole('radio', {name: 'Option 2'})).toBeChecked()

    })

})

test('checkboxes', async ({ page }) => {
    await page.getByRole('link', {name: 'Modal & Overlays'}).click()
    await page.getByRole('link', {name: 'Toastr'}).click()

    await page.getByRole('checkbox', {name: 'Hide on click'}).click({force: true})

    const allBoxes = await page.getByRole('checkbox').all()

    for (const box of allBoxes){
        await box.uncheck({ force: true })
        await box.check({ force: true })

        await expect(box).toBeChecked()
    }
})

test('Lists and dropdowns', async ({ page }) => {
    await page.getByRole('link', {name: 'Modal & Overlays'}).click()
    await page.getByRole('link', {name: 'Toastr'}).click()

    //standart dropdawn
    await page.getByRole('combobox').selectOption('info')
    await expect(page.getByRole('combobox')).toHaveValue('info')

    //custom dropdawns
    await page.locator('.form-group', {hasText: 'Position'}).locator('nb-select').click()
    //option 1
    //await page.getByRole('list').getByText('bottom-end').click()
    //option 2
    await page.locator('nb-option', {hasText: 'top-end'}).click()

    await expect(page.locator('.form-group', {hasText: 'Position'}).locator('nb-select')).toHaveText('top-end')

    //looping through the list
    const positionDropDownField = page.locator('.form-group', {hasText: 'Position'}).locator('nb-select')
    await positionDropDownField.click()
    const allListValues = await page.locator('nb-option').allTextContents()

    for (const listValue of allListValues){
        await page.locator('nb-option', {hasText: listValue}).click()
        await expect(positionDropDownField).toHaveText(listValue)
        await positionDropDownField.click()
    }
})


test('Tooltips', async ({ page }) => {
    await page.getByRole('link', {name: 'Modal & Overlays'}).click()
    await page.getByRole('link', {name: 'Tooltip'}).click()

    await page.getByRole('button', {name: 'Top'}).hover()
    await expect(page.getByRole('tooltip')).toHaveText('This is a tooltip')
})


test('Dialog box', async ({ page }) => {
    await page.getByText('Tables & Data').click()
    await page.getByText('Smart Table').click()

    // Listener always should be before locator!
    page.on('dialog', dialog => {
        expect(dialog.message()).toEqual('Are you sure you want to delete?')
        dialog.accept()
    })

    await page.locator('tr', {hasText: 'mdo@gmail.com'}).locator('.nb-trash').click()
    await expect(page.locator('tr', {hasText: 'mdo@gmail.com'})).not.toBeVisible()
})


test('Table', async ({ page }) => {
    await page.getByText('Tables & Data').click()
    await page.getByText('Smart Table').click()

    //1 how to select the searching row by any visible text
    const tableRowByEmail = page.getByRole('row', {name: 'twitter@outlook.com'})
    await tableRowByEmail.locator('.nb-edit').click()
    await tableRowByEmail.getByPlaceholder('Age').fill('35')
    await tableRowByEmail.locator('.nb-checkmark').click()

    await expect(tableRowByEmail.locator('td').last()).toHaveText('35')


    //2 get row by specific column value
    const tableRowById = page.getByRole('row').filter({has: page.getByRole('cell').nth(1).getByText('10')})
    await tableRowById.locator('.nb-edit').click()
    await page.locator('tbody').getByPlaceholder('E-mail').fill('test@test.com')
    await page.locator('tbody').locator('.nb-checkmark').click()

    await expect(tableRowById.locator('td').nth(5)).toHaveText('test@test.com')


    //loop through table rows
    const ages = ['20', '30', '40', '200']

    for (let age of ages){
        await page.getByPlaceholder('Age').fill(age)

        if(age == '200'){
            await expect(page.locator('tbody')).toContainText('No data found')
        } else {
            await expect(page.locator('tbody tr').first().locator('td').last()).toHaveText(age)
            const allTableRows = await page.locator('tbody tr').all()
            for(let row of allTableRows){
                await expect(row. locator('td').last()).toHaveText(age)
            }
        }
    }
})


test('Datapicker', async ({ page }) => {
    await page.getByRole('link', {name: 'Forms'}).click()
    await page.getByRole('link', {name: 'Datepicker'}).click()

    const calendarInputField = page.getByPlaceholder('Form Picker')

    await calendarInputField.click()

    const date = new Date()
    date.setDate(date.getDate() + 20)
    const expectedDay = date.getDate().toString()
    const expectedMonth = date.toLocaleString('En-US', {month: 'short'})
    const expectedMonthLong = date.toLocaleString('En-US', {month: 'long'})
    const expectedYear = date.getFullYear()
    const expectedDate = `${expectedMonth} ${expectedDay}, ${expectedYear}`

    let currentMonthAndYear = await page.locator('nb-calendar-view-mode').textContent()
    const expectedMonthAndYear = `${expectedMonthLong} ${expectedYear}`

    while(!currentMonthAndYear.includes(expectedMonthAndYear)){
        await page.locator('.next-month').click()
        currentMonthAndYear = await page.locator('nb-calendar-view-mode').textContent()
    }
    
    await page.locator('.day-cell:not(.bounding-month)').getByText(expectedDay, {exact: true}).click()
    await expect(calendarInputField).toHaveValue(expectedDate)
})


test('Sliders', async({ page }) => {
    //1 setting the attribute values
    const tempGauge = page.locator('[tabtitle="Temperature"] ngx-temperature-dragger circle')
    const tempBox = page.locator('[tabtitle="Temperature"] ngx-temperature-dragger')
    await tempGauge.evaluate(element => {
        element.setAttribute('cx', '232.6309')
        element.setAttribute('cy', '232.6309')
    })
    await tempGauge.click()

    //2 mouse movement
    // const tempBox = page.locator('[tabtitle="Temperature"] ngx-temperature-dragger')
    // await tempBox.scrollIntoViewIfNeeded()

    // const box = await tempBox.boundingBox()
    // const x = box.x + box?.width / 2
    // const y = box.y + box?.height / 2

    // await page.mouse.move(x, y)
    // await page.mouse.down()
    // await page.mouse.move(x+100, y)
    // await page.mouse.move(x, y+100)
    // await page.mouse.up()

    await expect(tempBox).toContainText('30')
})


test('iFrame', async ({ page }) => {
    await page.getByRole('link', {name: 'Modal & Overlays'}).click()
    await page.getByRole('link', {name: 'Dialog'}).click()

    const frameLocator = await page.frameLocator('[data-cy="esc-close-iframe"]')

    await frameLocator.getByRole('button', {name: 'Open Dialog with esc close'}).click()
})



test("Drag'n'Drop", async ({ page }) => {
    await page.getByRole('link', {name: 'Extra Components'}).click()
    await page.getByRole('link', {name: 'Drag & Drop'}).click()
    //1
    await page.getByText(' Get groceries ').dragTo(page.locator('#drop-list'))

    //2
    await page.getByText(' Feed the dog ').hover()
    await page.mouse.down()
    await page.locator('#drop-list').hover()
    await page.mouse.up()
})