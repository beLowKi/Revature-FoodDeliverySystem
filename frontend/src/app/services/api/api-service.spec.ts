import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { ApiService, API_URL } from './api-service';
import { authInterceptor } from '../auth/auth.interceptor';
import { AuthService } from '../auth/auth-service';

describe('ApiService', () => {
    let service: ApiService;
    let httpTesting: HttpTestingController;

    beforeEach(() => {
        localStorage.removeItem('authToken');
        localStorage.removeItem('authUser');
        localStorage.removeItem('rememberMe');
        TestBed.configureTestingModule({
            providers: [
                ApiService,
                provideHttpClient(withInterceptors([authInterceptor])),
                provideHttpClientTesting(),
            ],
        });
        service = TestBed.inject(ApiService);
        httpTesting = TestBed.inject(HttpTestingController);
    });

    afterEach(() => {
        httpTesting.verify();
        TestBed.inject(AuthService).clearSession();

    it('should be created', () => {
        expect(service).toBeTruthy();
    });

    it('posts login credentials and remembers the returned token when requested', () => {
        let responseToken: string | undefined;

        service.login('diner', 'secret', true).subscribe(response => {
            responseToken = response.token;
        });

        const request = httpTesting.expectOne(`${API_URL}/api/auth/login`);
        expect(request.request.method).toBe('POST');
        expect(request.request.body).toEqual({ username: 'diner', password: 'secret' });
        request.flush({ token: 'jwt-token' });

        expect(responseToken).toBe('jwt-token');
        expect(localStorage.getItem('authToken')).toBe('jwt-token');
        expect(localStorage.getItem('rememberMe')).toBe('true');
    });

    it('posts signup credentials and keeps the returned token in memory only', () => {
        service.signup('new-diner', 'secret').subscribe();

        const request = httpTesting.expectOne(`${API_URL}/api/auth/register`);
        expect(request.request.method).toBe('POST');
        expect(request.request.body).toEqual({ username: 'new-diner', password: 'secret' });
        request.flush({ token: 'new-jwt-token' });

        expect(TestBed.inject(AuthService).token()).toBe('new-jwt-token');
        expect(localStorage.getItem('authToken')).toBeNull();
        expect(localStorage.getItem('rememberMe')).toBeNull();
    });

    it('sends the stored JWT as a Bearer authorization header', () => {
        TestBed.inject(AuthService).setToken('jwt-token');

        service.getUsers().subscribe();

        const request = httpTesting.expectOne(`${API_URL}/users`);
        expect(request.request.headers.get('Authorization')).toBe('Bearer jwt-token');
        request.flush([]);
    it('should request restaurants from the API', () => {
        service.getRestaurants().subscribe((restaurants) => {
            expect(restaurants).toEqual([]);
        });

        const request = httpTesting.expectOne(`${API_URL}/restaurants`);
        expect(request.request.method).toBe('GET');
        request.flush([]);
    });

    afterEach(() => {
        httpTesting.verify();
    });
});
