import { ComponentFixture, TestBed } from '@angular/core/testing';
import { DishDetails } from './dish-details';
import { provideRouter, Router } from '@angular/router';

describe('DishDetails', () => {
    let component: DishDetails;
    let fixture: ComponentFixture<DishDetails>;
    let router: Router;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            imports: [DishDetails],
            providers: [
                provideRouter([])
            ],
        }).compileComponents();

        router = TestBed.inject(Router);
        fixture = TestBed.createComponent(DishDetails);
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
