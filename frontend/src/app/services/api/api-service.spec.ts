import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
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

    it('should request restaurants from the API', () => {
        service.getRestaurants().subscribe(restaurants => {
            expect(restaurants).toEqual([]);
        });

        const request = httpTesting.expectOne(`${API_URL}/restaurants`);
        expect(request.request.method).toBe('GET');
        request.flush([]);
    });
});
