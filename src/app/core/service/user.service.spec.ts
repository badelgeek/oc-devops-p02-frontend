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
import { UserListResponse } from '../models/UserListResponse';
import { UserDetail } from '../models/UserDetail';
import { UpdateUserRequest } from '../models/UpdateUserRequest';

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
    const backendResponse: LoginResponse = {
      token: 'this-is-my-token',
      fullName: 'John Doe',
    };
    let serviceResponse: LoginResponse | undefined;

    // WHEN
    service.login(credentials).subscribe((response) => {
      serviceResponse = response;
    });

    // THEN
    const req = httpMock.expectOne('/api/login');
    expect(req.request.method).toBe('POST');
    expect(req.request.body).toEqual(credentials);

    req.flush(backendResponse);
    expect(serviceResponse).toEqual(backendResponse);
  });

  it('should get user list', () => {
    // GIVEN
    const backendResponse: UserListResponse = {
      users: [
        {
          id: 1,
          firstName: 'John',
          lastName: 'Doe',
        },
      ],
    };
    let serviceResponse: UserListResponse | undefined;

    // WHEN
    service.getUsers().subscribe((response) => {
      serviceResponse = response;
    });

    // THEN
    const req = httpMock.expectOne('/api/users');
    expect(req.request.method).toBe('GET');

    req.flush(backendResponse);
    expect(serviceResponse).toEqual(backendResponse);
  });

  it('should get user details', () => {
    // GIVEN
    const userId = 1;
    const backendResponse: UserDetail = {
      id: userId,
      login: 'user',
      firstName: 'John',
      lastName: 'Doe',
      createdAt: '2026-12-08T10:00:00Z',
    };
    let serviceResponse: UserDetail | undefined;

    // WHEN
    service.getUser(userId).subscribe((response) => {
      serviceResponse = response;
    });

    // THEN
    const req = httpMock.expectOne(`/api/users/${userId}`);
    expect(req.request.method).toBe('GET');

    req.flush(backendResponse);
    expect(serviceResponse).toEqual(backendResponse);
  });

  it('should add user', () => {
    // GIVEN
    const user: CreateUserRequest = {
      login: 'user',
      password: 'password',
      firstName: 'John',
      lastName: 'Doe',
    };

    // WHEN
    service.addUser(user).subscribe();

    // THEN
    const req = httpMock.expectOne('/api/users');
    expect(req.request.method).toBe('POST');
    expect(req.request.body).toEqual(user);

    req.flush(null);
  });

  it('should update user', () => {
    // GIVEN
    const userId = 1;
    const newUserInfos: UpdateUserRequest = {
      login: 'updated-user',
      firstName: 'Jane',
      lastName: 'Doe',
    };
    const backendResponse: UserDetail = {
      id: userId,
      login: newUserInfos.login,
      firstName: newUserInfos.firstName,
      lastName: newUserInfos.lastName,
      createdAt: '2026-12-08T10:00:00Z',
    };
    let serviceResponse: UserDetail | undefined;

    // WHEN
    service.updateUser(userId, newUserInfos).subscribe((response) => {
      serviceResponse = response;
    });

    // THEN
    const req = httpMock.expectOne(`/api/users/${userId}`);
    expect(req.request.method).toBe('PUT');
    expect(req.request.body).toEqual(newUserInfos);

    req.flush(backendResponse);
    expect(serviceResponse).toEqual(backendResponse);
  });

  it('should delete user', () => {
    // GIVEN
    const userId = 1;

    // WHEN
    service.deleteUser(userId).subscribe();

    // THEN
    const req = httpMock.expectOne(`/api/users/${userId}`);
    expect(req.request.method).toBe('DELETE');

    req.flush(null);
  });
});
