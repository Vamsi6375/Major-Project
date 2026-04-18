describe('Travel Insurance Full Inspector', () => {

    it('inspect all missing selectors', () => {
        cy.visit('https://www.policybazaar.com/travel-insurance/', { timeout: 20000 })
        cy.wait(3000)

        // Select Germany
        cy.get('#destination-autocomplete').click({ force: true })
        cy.wait(1000)
        cy.get('#destination-search').type('Germany', { force: true })
        cy.wait(1000)
        cy.get('label').contains('Germany').click({ force: true })
        cy.wait(500)
        cy.contains('Done').first().click({ force: true })
        cy.wait(1000)

        // Select start date 20 and end date 30
        cy.get('#startdate').click({ force: true })
        cy.wait(1000)
        cy.get('.lightpick__day.is-available').contains('20').first().click({ force: true })
        cy.wait(500)
        cy.get('.lightpick__day.is-available').contains('30').first().click({ force: true })
        cy.wait(1000)

        // Select traveller 1 age 22
        cy.get('#travellerAge1').select('22', { force: true })
        cy.wait(500)

        // Click number 2 for second traveller
        cy.get('#tcl-item-2').click({ force: true })
        cy.wait(2000)

        // Log all select dropdowns after selecting 2 travellers
        cy.log('--- All Select Dropdowns ---')
        cy.get('select').each(($el) => {
            const id = $el.attr('id') || ''
            const name = $el.attr('name') || ''
            const cls = $el.attr('class') || ''
            cy.log('Select: id=' + id + ' | name=' + name + ' | class=' + cls)
        })

        // Click Done to confirm travellers
        cy.contains('Done').last().click({ force: true })
        cy.wait(1000)

        // Log all inputs after Done - looking for name, phone, email
        cy.log('--- All Inputs After Done ---')
        cy.get('input').each(($el) => {
            const id = $el.attr('id') || ''
            const placeholder = $el.attr('placeholder') || ''
            const name = $el.attr('name') || ''
            if(id || placeholder) {
                cy.log('Input: id=' + id + ' | placeholder=' + placeholder + ' | name=' + name)
            }
        })

        // Click View Plans
        cy.contains('View plans').first().click({ force: true })
        cy.wait(5000)

        // Log URL after clicking View Plans
        cy.url().then(url => cy.log('URL: ' + url))

        // Log plan related elements on results page
        cy.log('--- Plan Elements ---')
        cy.get('body').then(($body) => {
            $body.find('[class*="plan"], [class*="price"], [class*="premium"], [class*="company"], [class*="insurer"]').each((i, el) => {
                const text = Cypress.$(el).text().trim().substring(0, 60)
                const cls = Cypress.$(el).attr('class') || ''
                if(text) cy.log('[' + i + '] class=' + cls + ' | text=' + text)
            })
        })
    })
})