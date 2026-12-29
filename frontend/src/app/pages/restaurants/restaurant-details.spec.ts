import { ComponentFixture, TestBed } from '@angular/core/testing';
import { RestaurantDetails } from './restaurant-details';
import { provideRouter, Router } from '@angular/router';

describe('RestaurantDetails', () => {
    let component: RestaurantDetails;
    let fixture: ComponentFixture<RestaurantDetails>;
    let router: Router;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            imports: [RestaurantDetails],
            providers: [
                provideRouter([])
            ],
        }).compileComponents();

        router = TestBed.inject(Router);
        // vi.spyOn(router, 'navigateByUrl').mockResolvedValue(true);
        fixture = TestBed.createComponent(RestaurantDetails);
        fixture.componentRef.setInput('id', 42);
        component = fixture.componentInstance;
        fixture.detectChanges();
        await fixture.whenStable();
        fixture.detectChanges();
    });

    it('should create', () => {
        expect(component).toBeTruthy();
    });
});
