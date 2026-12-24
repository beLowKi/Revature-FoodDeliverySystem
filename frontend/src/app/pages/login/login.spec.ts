import { HttpErrorResponse } from '@angular/common/http';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { NEVER, of, throwError } from 'rxjs';
import { ApiService } from '../../services/api/api-service';
import { AUTH_REQUEST_TIMEOUT_MS, AuthService } from '../../services/auth/auth-service';
import { LoginPage } from './login';

describe('LoginPage', () => {
    let component: LoginPage;
    let fixture: ComponentFixture<LoginPage>;
    let api: { login: ReturnType<typeof vi.fn> };
    let auth: {
        isAuthenticated: ReturnType<typeof vi.fn>;
        loadCurrentUser: ReturnType<typeof vi.fn>;
    };
    let router: Router;

    beforeEach(async () => {
        api = {
            login: vi.fn().mockReturnValue(of({ token: 'test-token' })),
        };
        auth = {
            isAuthenticated: vi.fn().mockReturnValue(false),
            loadCurrentUser: vi.fn().mockReturnValue(of({ id: 1, name: 'Diner', email: 'diner@example.com' })),
        };
        await TestBed.configureTestingModule({
            imports: [LoginPage],
            providers: [
                { provide: ApiService, useValue: api },
                { provide: AuthService, useValue: auth },
                provideRouter([]),
            ],
        }).compileComponents();

        router = TestBed.inject(Router);
        vi.spyOn(router, 'navigateByUrl').mockResolvedValue(true);
        fixture = TestBed.createComponent(LoginPage);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it('should create', () => {
        expect(component).toBeTruthy();
    });

    it('renders email and password fields without signup inputs', () => {
        expect(fixture.nativeElement.querySelector('input[type="email"]')).toBeTruthy();
        expect(fixture.nativeElement.querySelector('input[name="username"]')).toBeNull();
        expect(fixture.nativeElement.querySelector('a[routerLink="/register"]')).toBeTruthy();
    });

    it('rejects empty values and renders field errors after submission', () => {
        component.email.set(' ');
        component.password.set('\t');

        component.submit();
        fixture.detectChanges();

        expect(api.login).not.toHaveBeenCalled();
        expect(fixture.nativeElement.querySelector('#email.is-invalid')).toBeTruthy();
        expect(fixture.nativeElement.querySelector('#password.is-invalid')).toBeTruthy();
        expect(fixture.nativeElement.querySelectorAll('small.text-danger')).toHaveLength(2);
        expect(fixture.nativeElement.querySelector('#email').getAttribute('title')).toContain('required');
        expect(fixture.nativeElement.querySelector('#password').getAttribute('aria-describedby')).toBe('password-error');
    });

    it('rejects malformed email addresses without calling the API', () => {
        component.email.set('not-an-email');
        component.password.set('legacy');

        component.submit();
        fixture.detectChanges();

        expect(api.login).not.toHaveBeenCalled();
        expect(fixture.nativeElement.querySelector('#email').classList).toContain('is-invalid');
        expect(fixture.nativeElement.querySelector('#email-error').textContent).toContain('valid email');
    });

    it('shows an invalid field as soon as it is touched', () => {
        const email = fixture.nativeElement.querySelector('#email') as HTMLInputElement;
        email.dispatchEvent(new Event('blur'));
        fixture.detectChanges();

        expect(email.classList).toContain('is-invalid');
        expect(fixture.nativeElement.querySelector('#email-error').textContent).toContain('required');
        expect(fixture.nativeElement.querySelector('#password.is-invalid')).toBeNull();
    });

    it('trims email but passes the original password through the existing login flow', () => {
        component.email.set(' diner@example.com ');
        component.password.set('  legacy  ');
        component.rememberMe.set(true);

        component.submit();

        expect(api.login).toHaveBeenCalledWith('diner@example.com', '  legacy  ', true);
        expect(auth.loadCurrentUser).toHaveBeenCalled();
        expect(component.successMessage()).toBe('You are signed in.');
        expect(router.navigateByUrl).toHaveBeenCalledWith('/');
    });

    it('ends a hanging login request and shows a timeout message', async () => {
        vi.useFakeTimers();
        try {
            api.login.mockReturnValue(NEVER);
            component.email.set('diner@example.com');
            component.password.set('secret');

            component.submit();
            expect(component.isSubmitting()).toBe(true);

            await vi.advanceTimersByTimeAsync(AUTH_REQUEST_TIMEOUT_MS);

            expect(component.isSubmitting()).toBe(false);
            expect(component.errorMessage()).toContain('Sign-in timed out');
        } finally {
            vi.useRealTimers();
        }
    });

    it('shows friendly feedback when login returns 404', () => {
        api.login.mockReturnValue(throwError(() =>
            new HttpErrorResponse({ status: 404, statusText: 'Not Found' }),
        ));
        component.email.set('diner@example.com');
        component.password.set('secret');

        component.submit();
        fixture.detectChanges();

        const message = fixture.nativeElement.querySelector('[role="alert"]').textContent;
        expect(component.isSubmitting()).toBe(false);
        expect(message).toContain('try again later');
        expect(message).not.toMatch(/endpoint|404/i);
    });
});
