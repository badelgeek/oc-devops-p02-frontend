import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ActivatedRoute, provideRouter } from '@angular/router';
import { UserDetailComponent } from './user-detail.component';
import {
  HttpTestingController,
  provideHttpClientTesting,
} from '@angular/common/http/testing';
import { provideHttpClient } from '@angular/common/http';
import { UserDetail } from '../../../core/models/UserDetail';

describe('UserDetailComponent', () => {
  let component: UserDetailComponent;
  let fixture: ComponentFixture<UserDetailComponent>;
  let httpMock: HttpTestingController;

  const userDetailBackendResponse: UserDetail = {
    id: 1,
    firstName: 'John',
    lastName: 'Doe',
    login: 'john',
    createdAt: '2026-01-01T10:00:00Z',
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [UserDetailComponent],
      providers: [
        provideRouter([]),
        {
          provide: ActivatedRoute,
          useValue: { snapshot: { params: { id: '1' } } },
        },
        provideHttpClient(),
        provideHttpClientTesting(),
      ],
    }).compileComponents();

    httpMock = TestBed.inject(HttpTestingController);
    fixture = TestBed.createComponent(UserDetailComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();

    const req = httpMock.expectOne({
      method: 'GET',
      url: `/api/users/${userDetailBackendResponse.id}`,
    });

    req.flush(userDetailBackendResponse);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should enable edit mode', () => {
    // GIVEN

    // WHEN
    component.setEditMode(true);

    // THEN
    expect(component.isEditMode).toBe(true);
    expect(component.userForm.controls.firstName.enabled).toBe(true);
    expect(component.userForm.controls.lastName.enabled).toBe(true);
  });

  it('should load user details', async () => {
    // GIVEN

    // WHEN

    // THEN
    expect(component.isEditMode).toBe(false);
    expect(component.userForm.get('login')?.value).toEqual(
      userDetailBackendResponse.login,
    );
    expect(component.userForm.get('firstName')?.value).toEqual(
      userDetailBackendResponse.firstName,
    );
    expect(component.userForm.get('lastName')?.value).toEqual(
      userDetailBackendResponse.lastName,
    );
    expect(component.loading).toBe(false);
    expect(component.loadErrorMessage).toBe('');
  });

  it('should update user', () => {
    // GIVEN
    const updateUser = {
      firstName: 'Jane',
    };

    // WHEN
    component.setEditMode(true);
    component.userForm.get('firstName')?.setValue(updateUser.firstName);
    component.onSubmitSave();
    const updateReq = httpMock.expectOne({
      method: 'PUT',
      url: `/api/users/${userDetailBackendResponse.id}`,
    });
    updateReq.flush({ ...userDetailBackendResponse, ...updateUser });

    // THEN
    expect(component.userForm.get('firstName')?.value).toBe('Jane');
    expect(component.userForm.controls.firstName.disabled).toBe(true);
    expect(component.errorMessage).toBe('');
    expect(component.isEditMode).toBe(false);
  });
});
