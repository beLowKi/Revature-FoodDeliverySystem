import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { NewUserData } from '../../models/user.model';
import { ApiService, API_URL } from './api-service';
import { AuthService } from '../auth/auth-service';
import { authInterceptor } from '../auth/auth.interceptor';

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
    });

    it('should be created', () => {
        expect(service).toBeTruthy();
    });

    it('posts login credentials and remembers the returned token when requested', () => {
        let responseToken: string | undefined;

        service.login('diner@example.com', 'secret', true).subscribe(response => {
            responseToken = response.token;
        });

        const request = httpTesting.expectOne(`${API_URL}/api/auth/login`);
        expect(request.request.method).toBe('POST');
        expect(request.request.body).toEqual({ email: 'diner@example.com', password: 'secret' });
        request.flush({ token: 'jwt-token' });

        expect(responseToken).toBe('jwt-token');
        expect(localStorage.getItem('authToken')).toBe('jwt-token');
        expect(localStorage.getItem('rememberMe')).toBe('true');
    });

    it('registers the full new-user payload and keeps the token in memory only', () => {
        const newUser: NewUserData = {
            name: 'New Diner',
            email: 'new-diner@example.com',
            password: 'secret',
            phone: '555-0123',
            address: '4 Food Street',
            city: 'Austin',
            postalCode: '78701',
        };
        service.register(newUser).subscribe();

        const request = httpTesting.expectOne(`${API_URL}/api/auth/register`);
        expect(request.request.method).toBe('POST');
        expect(request.request.body).toEqual(newUser);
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
    });

    it('should request restaurants from the API', () => {
        service.getRestaurants().subscribe(restaurants => {
            expect(restaurants).toEqual([]);
        });

        const request = httpTesting.expectOne(`${API_URL}/restaurants`);
        expect(request.request.method).toBe('GET');
        request.flush([]);
    });
});
