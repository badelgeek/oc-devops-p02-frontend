import { ComponentFixture, TestBed } from '@angular/core/testing';
import { LoginComponent } from './login.component';
import { provideHttpClient } from '@angular/common/http';
import { provideRouter } from '@angular/router';
import {
  HttpTestingController,
  provideHttpClientTesting,
} from '@angular/common/http/testing';

describe('LoginComponent', () => {
  let component: LoginComponent;
  let fixture: ComponentFixture<LoginComponent>;
  let httpMock: HttpTestingController;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LoginComponent],
      providers: [
        provideHttpClient(),
        provideHttpClientTesting(),
        provideRouter([]),
      ],
    }).compileComponents();

    httpMock = TestBed.inject(HttpTestingController);
    fixture = TestBed.createComponent(LoginComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('should create', () => {
    // THEN
    expect(component).toBeTruthy();
  });

  it('should have login form valid when credentials are provided', () => {
    // GIVEN

    // WHEN
    component.form['login'].setValue('admin');
    component.form['password'].setValue('secret');

    // THEN
    expect(component.loginForm.valid).toBe(true);
    expect(component.loginForm.errors).toBeNull();
  });

  it('should reset login form', () => {
    // GIVEN
    component.form['login'].setValue('admin');
    component.form['password'].setValue('secret');
    component.errorMessage = 'error';
    component.submitted = true;

    // WHEN
    component.onReset();

    // THEN
    expect(component.form['login'].value).toBe(null);
    expect(component.form['password'].value).toBe(null);
    expect(component.submitted).toBe(false);
    expect(component.errorMessage).toBe('');
  });

  it('should submit login form', () => {
    // GIVEN
    component.form['login'].setValue('admin');
    component.form['password'].setValue('secret');
    const backendResponse = { token: 'test-token', fullName: 'Admin User' };

    // WHEN
    component.onSubmit();
    const req = httpMock.expectOne('/api/login');
    req.flush(backendResponse);

    // THEN
    expect(component.submitted).toBe(true);
    expect(component.errorMessage).toBe('');
    expect(component.loginResponse).toEqual(backendResponse);
  });
});
