import type { UserLight } from '../../src/app/core/models/UserLight';

describe('User creation', () => {
  const credentials = {
    login: 'John',
    password: 'password',
  };

  const newUser = {
    firstName: 'Jane',
    lastName: 'Doe',
    login: 'jane',
    password: 'password',
  };

  beforeEach(() => {
    // GIVEN
    const users: UserLight[] = [];

    cy.intercept('POST', '/api/login', {
      statusCode: 200,
      body: { token: 'cypress-test-token', fullName: 'John Doe' },
    }).as('loginUserAPI');

    cy.intercept('GET', '/api/users', (request) => {
      request.reply({ statusCode: 200, body: { users } });
    }).as('getUsersAPI');

    cy.intercept('POST', '/api/users', (request) => {
      users.push({
        id: 1,
        firstName: request.body.firstName,
        lastName: request.body.lastName,
      });
      request.reply({ statusCode: 201, body: null });
    }).as('createUserAPI');

    cy.visit('/login');
    cy.get('[formControlName="login"]').type(credentials.login);
    cy.get('[formControlName="password"]').type(credentials.password);
    cy.get('button[type="submit"]').click();
    cy.wait('@loginUserAPI');
    cy.wait('@getUsersAPI');

    cy.get('a[aria-label="Add a user"]').click();
    cy.location('pathname').should('eq', '/users/new');

    cy.get('[formControlName="firstName"]').as('firstName');
    cy.get('[formControlName="lastName"]').as('lastName');
    cy.get('[formControlName="login"]').as('login');
    cy.get('[formControlName="password"]').as('password');
    cy.get('button[type="submit"]').as('createUserButton');
    cy.contains('a', 'Cancel').as('cancelLink');
  });

  it('should display the user creation form and its fields', () => {
    // THEN
    cy.get('form').should('be.visible');
    cy.get('@firstName').should('be.visible');
    cy.get('@lastName').should('be.visible');
    cy.get('@login').should('be.visible');
    cy.get('@password').should('be.visible');
    cy.get('@createUserButton').should('be.visible');
    cy.get('@cancelLink').should('be.visible');
  });

  it('should cancel user creation and return to the users list', () => {
    // WHEN
    cy.get('@cancelLink').click();

    // THEN
    cy.location('pathname').should('eq', '/users');
  });

  it('should create a user and display it in the users list', () => {
    // WHEN
    cy.get('@firstName').type(newUser.firstName);
    cy.get('@lastName').type(newUser.lastName);
    cy.get('@login').type(newUser.login);
    cy.get('@password').type(newUser.password);
    cy.get('@createUserButton').click();

    // THEN
    cy.wait('@createUserAPI').then(({ request }) => {
      expect(request.body).to.deep.equal(newUser);
    });

    cy.wait('@getUsersAPI');
    cy.location('pathname').should('eq', '/users');
  });
});
