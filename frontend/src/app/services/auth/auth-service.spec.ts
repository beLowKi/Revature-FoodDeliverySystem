import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { Router } from '@angular/router';
import { API_URL } from '../api/api-config';
import { authInterceptor } from './auth.interceptor';
import { AUTH_REQUEST_TIMEOUT_MS, AuthService } from './auth-service';

describe('AuthService', () => {
    let service: AuthService;
    let httpTesting: HttpTestingController;
    let router: { navigateByUrl: ReturnType<typeof vi.fn> };

    beforeEach(() => {
        localStorage.removeItem('authToken');
        localStorage.removeItem('authUser');
        localStorage.removeItem('rememberMe');
        router = { navigateByUrl: vi.fn() };
        TestBed.configureTestingModule({
            providers: [
                { provide: Router, useValue: router },
                provideHttpClient(withInterceptors([authInterceptor])),
                provideHttpClientTesting(),
            ],
        });
        httpTesting = TestBed.inject(HttpTestingController);
    });

    afterEach(() => {
        httpTesting.verify();
        localStorage.removeItem('authToken');
        localStorage.removeItem('authUser');
        localStorage.removeItem('rememberMe');
    });

    it('restores a remembered session through /api/auth/me and caches only safe profile fields', async () => {
        localStorage.setItem('authToken', 'saved-jwt');
        localStorage.setItem('rememberMe', 'true');
        service = TestBed.inject(AuthService);

        const initialization = service.initializeSession();
        const request = httpTesting.expectOne(`${API_URL}/api/auth/me`);
        expect(request.request.method).toBe('GET');
        expect(request.request.headers.get('Authorization')).toBe('Bearer saved-jwt');
        request.flush({
            id: 7,
            name: 'Diner',
            email: 'diner@example.com',
            passwordHash: 'must-not-be-saved',
            address: 'private address',
        });
        await initialization;

        expect(service.user()).toEqual({ id: 7, name: 'Diner', email: 'diner@example.com' });
        expect(JSON.parse(localStorage.getItem('authUser') ?? '{}')).toEqual({
            id: 7,
            name: 'Diner',
            email: 'diner@example.com',
        });
    });

    it('clears a rejected token and redirects to login', async () => {
        localStorage.setItem('authToken', 'invalid-jwt');
        localStorage.setItem('rememberMe', 'true');
        localStorage.setItem('authUser', JSON.stringify({ id: 7, name: 'Diner', email: 'diner@example.com' }));
        service = TestBed.inject(AuthService);

        const initialization = service.initializeSession();
        httpTesting.expectOne(`${API_URL}/api/auth/me`).flush(null, {
            status: 401,
            statusText: 'Unauthorized',
        });
        await initialization;

        expect(service.isAuthenticated()).toBe(false);
        expect(service.user()).toBeNull();
        expect(localStorage.getItem('authToken')).toBeNull();
        expect(localStorage.getItem('authUser')).toBeNull();
        expect(router.navigateByUrl).toHaveBeenCalledWith('/login');
    });

    it('times out startup validation, clears the remembered session, and redirects', async () => {
        vi.useFakeTimers();
        try {
            localStorage.setItem('authToken', 'slow-jwt');
            localStorage.setItem('rememberMe', 'true');
            service = TestBed.inject(AuthService);

            const initialization = service.initializeSession();
            const request = httpTesting.expectOne(`${API_URL}/api/auth/me`);
            await vi.advanceTimersByTimeAsync(AUTH_REQUEST_TIMEOUT_MS);
            await initialization;

            expect(request.cancelled).toBe(true);
            expect(service.isAuthenticated()).toBe(false);
            expect(localStorage.getItem('authToken')).toBeNull();
            expect(router.navigateByUrl).toHaveBeenCalledWith('/login');
        } finally {
            vi.useRealTimers();
        }
    });

    it('keeps the token in memory only when Remember Me is not selected', () => {
        service = TestBed.inject(AuthService);
        service.setToken('temporary-jwt', false);

        expect(service.token()).toBe('temporary-jwt');
        expect(service.isAuthenticated()).toBe(true);
        expect(localStorage.getItem('authToken')).toBeNull();
    });
});
