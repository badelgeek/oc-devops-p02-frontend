import { TestBed } from '@angular/core/testing';
import { authGuard } from './auth.guard';
import {
  ActivatedRouteSnapshot,
  provideRouter,
  RouterStateSnapshot,
} from '@angular/router';
import { UserService } from '../service/user.service';

describe('Auth Guard', () => {
  const userService = { getToken: jest.fn() };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      providers: [
        provideRouter([]),
        {
          provide: UserService,
          useValue: userService,
        },
      ],
    });
  });

  it('should allow access when authenticated', () => {
    // GIVEN
    userService.getToken.mockReturnValue('my-token');

    // WHEN
    const result = TestBed.runInInjectionContext(() =>
      authGuard({} as ActivatedRouteSnapshot, {} as RouterStateSnapshot),
    );

    // THEN
    expect(result).toBe(true);
  });
});
