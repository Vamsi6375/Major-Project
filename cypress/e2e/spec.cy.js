import HealthPage from '../Pages/HealthPage'
import CarInsurancePage from '../Pages/CarInsurancePage'
import TravelPage from '../Pages/TravelPage'

describe('PolicyBazaar Automation Project', () => {
    it.skip('Task 3 - Get all Health Insurance menu items and display', () => {
       cy.visit('https://www.policybazaar.com')
        HealthPage.hoverOnHealthMenu()
        HealthPage.getMenuItems()
    })
    it.skip('Task 2 - Car Insurance form validation and capture error', () => {
        cy.visit('https://www.policybazaar.com/motor-insurance/car-insurance/')
        CarInsurancePage.fillName()
        CarInsurancePage.clickViewPrices()
        CarInsurancePage.captureError()
    })
    it('Task 1 - Find 3 lowest travel insurance plans', () => {
        cy.visit('https://www.policybazaar.com/travel-insurance/')
        TravelPage.selectCountry()
        TravelPage.selectDates()
        TravelPage.selectAge1()
        TravelPage.selectAge2()
        TravelPage.clickViewPlans()
        TravelPage.display3LowestPlans()
        TravelPage.verifyGermanyAPI()
    })

})