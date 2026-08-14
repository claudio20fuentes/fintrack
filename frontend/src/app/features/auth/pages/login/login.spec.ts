import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Auth } from '../../services/auth';
import { Login } from './login';

describe('Login', () => {
  let component: Login;
  let fixture: ComponentFixture<Login>;
  let authService: Auth;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Login],
    }).compileComponents();
    authService = TestBed.inject(Auth);
    const loginSpy = vi.spyOn(authService, 'login');
    fixture = TestBed.createComponent(Login);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should be invalid when the form is empty', () => {
    expect(component.loginForm.invalid).toBe(true);
  });

  it('should be valid when email and password are valid', () => {
    component.loginForm.setValue({
      email: 'test@fintrack.com',
      password: '12345678',
    });

    expect(component.loginForm.valid).toBe(true);
  });

  it('should be invalid when email format is incorrect', () => {
    component.loginForm.controls.email.setValue('.com');

    expect(component.loginForm.controls.email.invalid).toBe(true);
  });

  it('should mark all fields as touched when submitting an invalid form', () => {
    component.onSubmit();

    expect(component.loginForm.controls.email.touched).toBe(true);
    expect(component.loginForm.controls.password.touched).toBe(true);
  });
  it('should call Auth.login when submitting a valid form', () => {
    const loginSpy = vi.spyOn(authService, 'login');

    component.loginForm.setValue({
      email: 'test@fintrack.com',
      password: '12345678',
    });

    component.onSubmit();

    expect(loginSpy).toHaveBeenCalledWith('test@fintrack.com', '12345678');
  });
});
