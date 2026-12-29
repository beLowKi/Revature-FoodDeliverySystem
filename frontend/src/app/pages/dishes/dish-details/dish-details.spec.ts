import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ActivatedRoute, convertToParamMap, provideRouter } from '@angular/router';
import { of } from 'rxjs';
import { DishData } from '../../../models/dish.model';
import { ApiService } from '../../../services/api/api-service';
import { DishDetails } from './dish-details';

const testDish: DishData = {
    id: 42,
    restaurantId: 1,
    name: 'Test Dish',
    description: 'A test dish.',
    category: 'Bowls',
    price: 10,
    vegetarian: true,
    imageUrl: '/test.jpg',
    available: true,
};

describe('DishDetails', () => {
    let component: DishDetails;
    let fixture: ComponentFixture<DishDetails>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            imports: [DishDetails],
            providers: [
                provideRouter([]),
                {
                    provide: ActivatedRoute,
                    useValue: { snapshot: { paramMap: convertToParamMap({ id: '42' }) } },
                },
                { provide: ApiService, useValue: { getDishById: () => of(testDish) } },
            ],
        }).compileComponents();

        fixture = TestBed.createComponent(DishDetails);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it('should create', () => {
        expect(component).toBeTruthy();
    });

    it('shows the dish', () => {
        expect(fixture.nativeElement.querySelector('h2').textContent).toContain('Test Dish');
    });
});