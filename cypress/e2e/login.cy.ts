describe('Login', () => {
  const user = {
    login: 'John',
    password: 'password',
  };

  beforeEach(() => {
    // GIVEN
    cy.visit('/login');

    cy.get('[formControlName="login"]').as('login');
    cy.get('[formControlName="password"]').as('password');
    cy.get('button[type="submit"]').as('loginButton');
    cy.get('button[type="reset"]').as('cancelButton');
  });

  it('should display the login form', () => {
    // THEN
    cy.get('form').should('be.visible');
    cy.get('@login').should('be.visible');
    cy.get('@password').should('be.visible');
    cy.get('@loginButton').should('be.visible');
    cy.get('@cancelButton').should('be.visible');
  });

  it('should clear form when Cancel is clicked', () => {
    // WHEN
    cy.get('@login').type(user.login);
    cy.get('@password').type(user.password);
    cy.get('@cancelButton').click();

    // THEN
    cy.get('@login').should('have.value', '');
    cy.get('@password').should('have.value', '');
  });

  it('should submit user login', () => {
    // GIVEN
    cy.intercept('POST', '/api/login', {
      statusCode: 200,
      body: { token: 'cypress-test-token', fullName: 'John Doe' },
    }).as('loginUserAPI');

    cy.intercept('GET', '/api/users', {
      statusCode: 200,
      body: { users: [] },
    }).as('getUsersAPI');

    // WHEN
    cy.get('@login').type(user.login);
    cy.get('@password').type(user.password);
    cy.get('@loginButton').click();

    // THEN
    cy.wait('@loginUserAPI').then(({ request }) => {
      expect(request.body).to.deep.equal(user);
    });

    cy.wait('@getUsersAPI');
    cy.location('pathname').should('eq', '/users');
  });
});
