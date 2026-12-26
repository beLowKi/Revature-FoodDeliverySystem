import { ComponentFixture, TestBed } from '@angular/core/testing';
import { RestaurantMenu } from './restaurant-menu';
import { provideRouter } from '@angular/router';
import { of } from 'rxjs';
import { ApiService } from '../../../services/api/api-service';

describe('RestaurantMenu', () => {
    let component: RestaurantMenu;
    let fixture: ComponentFixture<RestaurantMenu>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            imports: [RestaurantMenu],
            providers: [
                provideRouter([]),
                {
                    provide: ApiService,
                    useValue: {
                        getDishes: () => of([]),
                    }
                }
            ],
        }).compileComponents();

        fixture = TestBed.createComponent(RestaurantMenu);
        fixture.componentRef.setInput('id', 1);
        component = fixture.componentInstance;
        await fixture.whenStable();
    });

    it('should create', () => {
        expect(component).toBeTruthy();
    });
});
