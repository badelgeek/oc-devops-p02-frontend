describe('Home', () => {
  beforeEach(() => {
    cy.visit('/');
  });

  it('should check navigation', () => {
    cy.contains('Home').should('be.visible');
    cy.contains('Login').should('be.visible');
    cy.contains('Register').should('be.visible');
  });

  it('should open Login page', () => {
    cy.contains('Login').click();
    cy.location('pathname').should('eq', '/login');
  });

  it('should open Register page', () => {
    cy.contains('Register').click();
    cy.location('pathname').should('eq', '/register');
  });
});
