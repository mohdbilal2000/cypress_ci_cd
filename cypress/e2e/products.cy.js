describe('Products', () => {
  beforeEach(() => {
    cy.visit('https://www.saucedemo.com')

    cy.get('[data-test="username"]').type('standard_user')
    cy.get('[data-test="password"]').type('secret_sauce')
    cy.get('[data-test="login-button"]').click()

    cy.url().should('include', '/inventory')
  })

  it('shows inventory list', () => {
    cy.get('.inventory_item', { timeout: 10000 })
      .should('have.length.greaterThan', 0)
  })
})
