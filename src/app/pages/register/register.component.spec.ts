import { Component } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { provideRouter } from '@angular/router';
import {
  HttpTestingController,
  provideHttpClientTesting,
} from '@angular/common/http/testing';
import { RegisterComponent } from './register.component';

@Component({ standalone: true, template: '' })
class LoginRouteStub {}

describe('RegisterComponent', () => {
  let component: RegisterComponent;
  let fixture: ComponentFixture<RegisterComponent>;
  let httpMock: HttpTestingController;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RegisterComponent],
      providers: [
        provideHttpClient(),
        provideHttpClientTesting(),
        provideRouter([{ path: 'login', component: LoginRouteStub }]),
      ],
    }).compileComponents();

    httpMock = TestBed.inject(HttpTestingController);
    fixture = TestBed.createComponent(RegisterComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should have register form valid when user data is provided', () => {
    // GIVEN
    const user = {
      firstName: 'Jane',
      lastName: 'Doe',
      login: 'jane',
      password: 'secret',
    };

    // WHEN
    component.registerForm.setValue(user);

    // THEN
    expect(component.registerForm.valid).toBe(true);
    expect(component.registerForm.errors).toBeNull();
  });

  it('should submit registration data', () => {
    // GIVEN
    const newUser = {
      firstName: 'Jane',
      lastName: 'Doe',
      login: 'jane',
      password: 'secret',
    };
    component.registerForm.setValue(newUser);

    // WHEN
    component.onSubmit();
    const req = httpMock.expectOne('/api/register');

    // THEN
    expect(req.request.method).toBe('POST');
    expect(req.request.body).toEqual(newUser);

    req.flush(null, { status: 201, statusText: 'Created' });
    expect(component.loading).toBe(false);
  });
});
