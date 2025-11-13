const {chromium} = require('playwright');

(async () => {

    const {chromium} = await chromium.launch({headless: false})

    const context = await browser.newContext()
    const page = await context.newPage()
    await page.goto('https://www.google.com')

    //seleccionar campo de busqueda y enviar un texto
    await page.fill('#APjFqb' , 'Documentacion de playwright')
    await page.press('#APjFqb' , 'Enter')

    //esperar a que los resultados se carguen
    await page.waitForSelector('h3')

    await page.click('text=Installation')

    await page.waitForTimeout(2000)

    await page.click('text=Community')

    await browser.close()

})()
