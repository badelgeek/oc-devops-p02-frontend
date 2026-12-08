import { TestBed } from '@angular/core/testing';

import { UserService } from './user.service';
import { provideHttpClient } from '@angular/common/http';
import { CreateUserRequest } from '../models/CreateUserRequest';
import {
  HttpTestingController,
  provideHttpClientTesting,
} from '@angular/common/http/testing';
import { LoginRequest } from '../models/LoginRequest';
import { LoginResponse } from '../models/LoginResponse';

describe('UserService', () => {
  let service: UserService;
  let httpMock: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    service = TestBed.inject(UserService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  // TESTS

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should set & retrieve token', () => {
    // GIVEN
    const token = 'this-is-my-token';

    // WHEN
    service.setToken(token);

    // THEN
    expect(service.getToken()).toEqual(token);
  });

  it('should register user', () => {
    // GIVEN
    const user: CreateUserRequest = {
      login: 'user',
      password: 'password',
      firstName: 'john',
      lastName: 'doe',
    };

    // WHEN
    service.register(user).subscribe();

    // THEN
    const req = httpMock.expectOne('/api/register');
    expect(req.request.method).toBe('POST');
    expect(req.request.body).toEqual(user);

    req.flush(null);
  });

  it('should login user', () => {
    // GIVEN
    const credentials: LoginRequest = {
      login: 'user',
      password: 'password',
    };
    const loginResponse: LoginResponse = {
      token: 'this-is-my-token',
      fullName: 'John Doe',
    };

    // WHEN
    service.login(credentials).subscribe((response) => {
      expect(response).toEqual(loginResponse);
    });

    // THEN
    const req = httpMock.expectOne('/api/login');
    expect(req.request.method).toBe('POST');
    expect(req.request.body).toEqual(credentials);

    req.flush(loginResponse);
  });
});
