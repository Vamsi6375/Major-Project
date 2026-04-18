
class TravelPage {
    selectCountry() {
        cy.get('#destination-autocomplete').click({ force: true })
        cy.get('#destination-search').type('Germany',{ force: true })
        cy.get('label').contains('Germany').click({ force: true })
        cy.contains('Done').first().click({ force: true })
    }
    selectDates() {
        cy.get('#startdate').click({ force: true })
        cy.get('.lightpick__day.is-available').contains('20').first().click({ force: true })
        cy.get('.lightpick__day.is-available').contains('30').first().click({ force: true })
    }
    selectAge1() {
        cy.get('#travellerAge1').select('22', { force: true })
    }
    selectAge2() {
        cy.get('#tcl-item-2').click({ force: true })
        cy.get('#travellerAge2').select('21', { force: true })
        cy.contains('Done').last().click({ force: true })
    }
    fillDummyDetails() {
        cy.get('#askname').type('Test User', { force: true })
        cy.get('#mobile-number').type('9876543210', { force: true })
        cy.get('#email').type('test@gmail.com', { force: true })
       
    }
    clickViewPlans() {
        cy.contains('View plans').first().click({ force: true })
    }
    display3LowestPlans() {
        const planList = []
        cy.get('.plan-name').each(($el) => {
            const text = $el.text().trim()
            if (text) {
                planList.push(text)
            }
        })
        .then(() => {
            cy.log('=== 3 Lowest Travel Insurance Plans ===')
            planList.slice(0, 3).forEach((plan, index) => {
                cy.log((index + 1) + '. ' + plan)
            })
        })
    }

   verifyGermanyAPI(){
    cy.request('GET','https://restcountries.com/v3.1/name/germany')
    .then((response)=>{
        cy.log('API status Code:'+response.status)
        cy.log('Country Name:'+response.body[0].name.common)
        cy.log('Rgeion:'+response.body[0].region)
    })
   }


}
export default new TravelPage()