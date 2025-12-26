describe('Authentication', () => {
  it('logs in with valid credentials', () => {

    // optional: silence external telemetry
    cy.intercept('POST', 'https://events.backtrace.io/**', {
      statusCode: 204,
    });

    cy.visit('https://www.saucedemo.com', {
      load: false, // 🔑 THIS IS THE KEY
    });

    cy.get('[data-test="username"]')
      .should('be.visible')
      .type('standard_user');

    cy.get('[data-test="password"]').type('secret_sauce');

    cy.get('[data-test="login-button"]').click();

    cy.location('pathname')
      .should('eq', '/inventory.html');
  });
});
