
class CarInsurancePage {
    fillName() {
        cy.get('#txtName').type('Test User', { force: true })
    }
    clickViewPrices() {
        cy.contains('button', 'View Prices').first().click({ force: true })
        cy.wait(1000)
    }
    captureError() {
        cy.get('.err').each(($el) => {
            const text = $el.text().trim()
            if (text) {
                cy.log('=== Warning Message ===')
                cy.log(text)
            }
        })
    }
}
export default new CarInsurancePage()