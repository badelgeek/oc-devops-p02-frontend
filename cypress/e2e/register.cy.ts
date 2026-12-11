describe('Register', () => {
  const user = {
    login: 'John',
    password: 'password',
    firstName: 'firstName',
    lastName: 'lastName',
  };

  beforeEach(() => {
    // GIVEN
    cy.visit('/register');

    cy.get('[formControlName="firstName"]').as('firstName');
    cy.get('[formControlName="lastName"]').as('lastName');
    cy.get('[formControlName="login"]').as('login');
    cy.get('[formControlName="password"]').as('password');
    cy.get('button[type="submit"]').as('registerButton');
    cy.get('button[type="reset"]').as('cancelButton');
  });

  it('should display the registration form and its fields', () => {
    // THEN
    cy.get('form').should('be.visible');
    cy.get('@firstName').should('be.visible');
    cy.get('@lastName').should('be.visible');
    cy.get('@login').should('be.visible');
    cy.get('@password').should('be.visible');
    cy.get('@registerButton').should('be.visible');
    cy.get('@cancelButton').should('be.visible');
  });

  it('should reset form when Cancel is clicked', () => {
    // WHEN
    cy.get('@firstName').type(user.firstName);
    cy.get('@lastName').type(user.lastName);
    cy.get('@login').type(user.login);
    cy.get('@password').type(user.password);
    cy.get('@cancelButton').click();

    // THEN
    cy.get('@firstName').should('have.value', '');
    cy.get('@lastName').should('have.value', '');
    cy.get('@login').should('have.value', '');
    cy.get('@password').should('have.value', '');
  });

  it('should submit user registration', () => {
    // GIVEN
    cy.intercept(
      {
        method: 'POST',
        url: '/api/register',
      },
      { body: null },
    ).as('registerUserAPI');

    // WHEN
    cy.get('@firstName').type(user.firstName);
    cy.get('@lastName').type(user.lastName);
    cy.get('@login').type(user.login);
    cy.get('@password').type(user.password);

    cy.get('@registerButton').click();

    // THEN
    cy.wait('@registerUserAPI').then(({ request }) => {
      expect(request.body).to.deep.equal(user);
    });

    cy.location('pathname').should('eq', '/login');
  });
});
