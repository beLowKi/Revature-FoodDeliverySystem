import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Router } from '@angular/router';
import { NEVER, of } from 'rxjs';
import { ApiService } from '../../services/api/api-service';
import { AUTH_REQUEST_TIMEOUT_MS, AuthService } from '../../services/auth/auth-service';
import { LoginPage } from './login';

describe('LoginPage', () => {
    let component: LoginPage;
    let fixture: ComponentFixture<LoginPage>;
    let api: { login: ReturnType<typeof vi.fn>; signup: ReturnType<typeof vi.fn> };
    let auth: {
        isAuthenticated: ReturnType<typeof vi.fn>;
        loadCurrentUser: ReturnType<typeof vi.fn>;
    };
    let router: { navigateByUrl: ReturnType<typeof vi.fn> };

    beforeEach(async () => {
        api = {
            login: vi.fn().mockReturnValue(of({ token: 'test-token' })),
            signup: vi.fn().mockReturnValue(of({ token: 'test-token' })),
        };
        auth = {
            isAuthenticated: vi.fn().mockReturnValue(false),
            loadCurrentUser: vi.fn().mockReturnValue(of({ id: 1, name: 'Diner', email: 'diner@example.com' })),
        };
        router = { navigateByUrl: vi.fn() };

        await TestBed.configureTestingModule({
            imports: [LoginPage],
            providers: [
                { provide: ApiService, useValue: api },
                { provide: AuthService, useValue: auth },
                { provide: Router, useValue: router },
            ],
        }).compileComponents();

        fixture = TestBed.createComponent(LoginPage);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it('should create', () => {
        expect(component).toBeTruthy();
    });

    it('rejects empty username or password', () => {
        component.username = ' ';
        component.password = 'secret';

        component.submit();

        expect(api.login).not.toHaveBeenCalled();
        expect(component.errorMessage).toContain('username and password');
    });

    it('switches to signup mode without changing the layout', () => {
        component.toggleMode();
        fixture.detectChanges();

        expect(fixture.nativeElement.querySelector('h1').textContent).toContain('Create your account');
        expect(fixture.nativeElement.querySelector('form')).toBeTruthy();
    });

    it('submits valid login credentials through ApiService', () => {
        component.username = ' diner ';
        component.password = 'secret';

        component.submit();

        expect(api.login).toHaveBeenCalledWith('diner', 'secret', false);
        expect(auth.loadCurrentUser).toHaveBeenCalled();
        expect(component.successMessage).toBe('You are signed in.');
        expect(router.navigateByUrl).toHaveBeenCalledWith('/');
    });

    it('passes Remember Me to the login request', () => {
        component.username = 'diner';
        component.password = 'secret';
        component.rememberMe = true;

        component.submit();

        expect(api.login).toHaveBeenCalledWith('diner', 'secret', true);
    });

    it('ends a hanging login request and shows a timeout message', async () => {
        vi.useFakeTimers();
        try {
            api.login.mockReturnValue(NEVER);
            component.username = 'diner';
            component.password = 'secret';

            component.submit();
            expect(component.isSubmitting).toBe(true);

            await vi.advanceTimersByTimeAsync(AUTH_REQUEST_TIMEOUT_MS);

            expect(component.isSubmitting).toBe(false);
            expect(component.errorMessage).toContain('Sign-in timed out');
        } finally {
            vi.useRealTimers();
        }
    });

    it('ends a hanging signup request and shows a timeout message', async () => {
        vi.useFakeTimers();
        try {
            component.toggleMode();
            api.signup.mockReturnValue(NEVER);
            component.username = 'new-diner';
            component.password = 'secret';

            component.submit();
            await vi.advanceTimersByTimeAsync(AUTH_REQUEST_TIMEOUT_MS);

            expect(component.isSubmitting).toBe(false);
            expect(component.errorMessage).toContain('Account creation timed out');
        } finally {
            vi.useRealTimers();
        }
    });

    it('submits valid signup credentials through ApiService', () => {
        component.toggleMode();
        component.username = 'new-diner';
        component.password = 'secret';

        component.submit();

        expect(api.signup).toHaveBeenCalledWith('new-diner', 'secret');
        expect(component.successMessage).toBe('Your account has been created.');
        expect(router.navigateByUrl).toHaveBeenCalledWith('/');
    });
});
