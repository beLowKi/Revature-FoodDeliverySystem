import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { ApiService } from './api-service';
import { API_URL } from './api-service';

describe('ApiService', () => {
    let service: ApiService;
    let httpTestingController: HttpTestingController;

    beforeEach(() => {
        TestBed.configureTestingModule({
            providers: [provideHttpClient(), provideHttpClientTesting()],
        });
        service = TestBed.inject(ApiService);
        httpTestingController = TestBed.inject(HttpTestingController);
    });

    it('should be created', () => {
        expect(service).toBeTruthy();
    });

    it('should request restaurants from the API', () => {
        service.getRestaurants().subscribe((restaurants) => {
            expect(restaurants).toEqual([]);
        });

        const request = httpTestingController.expectOne(`${API_URL}/restaurants`);
        expect(request.request.method).toBe('GET');
        request.flush([]);
    });

    afterEach(() => {
        httpTestingController.verify();
    });
});
