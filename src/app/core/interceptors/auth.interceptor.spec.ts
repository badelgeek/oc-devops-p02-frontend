import { TestBed } from '@angular/core/testing';
import { UserService } from '../service/user.service';
import { authInterceptor } from './auth.interceptor';
import {
  HttpTestingController,
  provideHttpClientTesting,
} from '@angular/common/http/testing';
import {
  HttpClient,
  provideHttpClient,
  withInterceptors,
} from '@angular/common/http';

describe('Auth Interceptor', () => {
  const userService = { getToken: jest.fn() };
  let httpMock: HttpTestingController;
  let http: HttpClient;

  beforeEach(() => {
    jest.resetAllMocks();
    TestBed.configureTestingModule({
      providers: [
        provideHttpClient(withInterceptors([authInterceptor])),
        provideHttpClientTesting(),
        { provide: UserService, useValue: userService },
      ],
    });
    httpMock = TestBed.inject(HttpTestingController);
    http = TestBed.inject(HttpClient);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('should add Authorization header when token is present', () => {
    // GIVEN
    const token = 'my-token';
    userService.getToken.mockReturnValue(token);

    // WHEN
    http.get('/').subscribe();

    // THEN
    const req = httpMock.expectOne('/');
    expect(req.request.headers.get('Authorization')).toEqual(`Bearer ${token}`);

    req.flush(null);
  });

  it('should Authorization header be null when token is missing', () => {
    // GIVEN
    const token = null;
    userService.getToken.mockReturnValue(token);

    // WHEN
    http.get('/').subscribe();

    // THEN
    const req = httpMock.expectOne('/');
    console.log(req.request.headers.get('Authorization'));
    expect(req.request.headers.get('Authorization')).toBeNull();

    req.flush(null);
  });
});
