import type { UserDetail } from '../../src/app/core/models/UserDetail';
import type { UserLight } from '../../src/app/core/models/UserLight';

describe('User details', () => {
  let users: UserLight[];

  const credentials = {
    login: 'john',
    password: 'password',
  };

  const user: UserDetail = {
    id: 2,
    login: 'jane',
    firstName: 'Jane',
    lastName: 'Doe',
    createdAt: '2024-01-02T03:04:05',
  };

  beforeEach(() => {
    // GIVEN
    users = [
      { id: user.id, firstName: user.firstName, lastName: user.lastName },
    ];

    cy.intercept('POST', '/api/login', {
      statusCode: 200,
      body: { token: 'cypress-test-token', fullName: 'John Doe' },
    }).as('loginUserAPI');

    cy.intercept('GET', '/api/users', (request) => {
      request.reply({ statusCode: 200, body: { users } });
    }).as('getUsersAPI');

    cy.intercept('GET', `/api/users/${user.id}`, {
      statusCode: 200,
      body: user,
    }).as('getUserDetailsAPI');

    cy.visit('/login');
    cy.get('[formControlName="login"]').type(credentials.login);
    cy.get('[formControlName="password"]').type(credentials.password);
    cy.get('button[type="submit"]').click();
    cy.wait('@loginUserAPI');
    cy.wait('@getUsersAPI');

    cy.contains('tr', user.firstName).find('a.details-button').click();
    cy.wait('@getUserDetailsAPI');

    cy.location('pathname').should('eq', `/users/${user.id}`);

    cy.get('[formControlName="id"]').as('id');
    cy.get('[formControlName="login"]').as('login');
    cy.get('[formControlName="password"]').as('password');
    cy.get('[formControlName="firstName"]').as('firstName');
    cy.get('[formControlName="lastName"]').as('lastName');
    cy.get('[formControlName="createdAt"]').as('createdAt');
    cy.get('button[aria-label="Edit user"]').as('editButton');
    cy.get('button[aria-label="Delete user"]').as('deleteButton');
  });

  it('should display the requested user details', () => {
    // THEN
    cy.get('@id').should('have.value', String(user.id)).and('be.disabled');
    cy.get('@login').should('have.value', user.login).and('be.disabled');
    cy.get('@password').should('have.value', '').and('be.disabled');
    cy.get('@firstName')
      .should('have.value', user.firstName)
      .and('be.disabled');
    cy.get('@lastName').should('have.value', user.lastName).and('be.disabled');
    cy.get('@createdAt').should('not.have.value', '').and('be.disabled');
    cy.get('button[aria-label="Edit user"]').should('be.visible');
    cy.get('button[aria-label="Delete user"]').should('be.visible');
  });

  it('should enable editable fields when Edit is clicked', () => {
    // WHEN
    cy.get('@editButton').click();

    // THEN
    cy.get('@login').should('be.enabled');
    cy.get('@password').should('be.enabled');
    cy.get('@firstName').should('be.enabled');
    cy.get('@lastName').should('be.enabled');
    cy.get('@id').should('be.disabled');
    cy.get('@createdAt').should('be.disabled');
    cy.contains('button', 'Save').should('be.visible');
    cy.contains('button', 'Cancel').should('be.visible');
  });

  it('should edit user details', () => {
    const updatedUser: UserDetail = {
      ...user,
      login: 'grace',
      firstName: 'Grace',
      lastName: 'Hopper',
    };

    // GIVEN
    cy.intercept('PUT', `/api/users/${user.id}`, {
      statusCode: 200,
      body: updatedUser,
    }).as('updateUserAPI');

    // WHEN
    cy.get('@editButton').click();
    cy.get('@login').clear().type(updatedUser.login);
    cy.get('@firstName').clear().type(updatedUser.firstName);
    cy.get('@lastName').clear().type(updatedUser.lastName);
    cy.contains('button', 'Save').click();

    // THEN
    cy.wait('@updateUserAPI').then(({ request }) => {
      expect(request.body).to.deep.equal({
        firstName: updatedUser.firstName,
        lastName: updatedUser.lastName,
        login: updatedUser.login,
      });
    });

    cy.get('@login').should('have.value', updatedUser.login).and('be.disabled');
    cy.get('@firstName')
      .should('have.value', updatedUser.firstName)
      .and('be.disabled');
    cy.get('@lastName')
      .should('have.value', updatedUser.lastName)
      .and('be.disabled');
  });

  it('should delete user', () => {
    // GIVEN
    cy.intercept('DELETE', `/api/users/${user.id}`, (request) => {
      users = users.filter((oneUser) => oneUser.id !== user.id);
      request.reply({ statusCode: 204 });
    }).as('deleteUserAPI');

    // WHEN
    cy.get('@deleteButton').click();
    cy.contains('button', 'Confirm Delete').should('be.visible').click();

    // THEN
    cy.wait('@deleteUserAPI');
    cy.wait('@getUsersAPI');
    cy.location('pathname').should('eq', '/users');
  });
});
