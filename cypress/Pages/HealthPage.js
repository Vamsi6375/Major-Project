class HealthPage {
    hoverOnHealthMenu() {
        cy.contains('a', 'Health Insurance')
            .first()
            .trigger('mouseover', { force: true })
    }
    getMenuItems() {

        const menuList = []

        cy.get('a[href*="health-insurance"]').each(($el) => {
            menuList.push($el.text().trim())
        })
        .then(() => {
            cy.log('=== Health Insurance Menu Items ===')
            menuList.forEach((item, index) => {
                cy.log((index + 1) + '. ' + item)
            })
        })
    }
}

export default new HealthPage()