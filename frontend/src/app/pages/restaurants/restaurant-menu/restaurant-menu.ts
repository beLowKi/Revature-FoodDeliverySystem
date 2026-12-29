import { CurrencyPipe } from '@angular/common';
import { Component, computed, inject, input, numberAttribute, signal } from '@angular/core';
import { toObservable, toSignal } from '@angular/core/rxjs-interop';
import { RouterLink } from '@angular/router';
import { catchError, map, of, startWith, switchMap } from 'rxjs';
import { DishData } from '../../../models/dish.model';
import { ApiService } from '../../../services/api/api-service';

@Component({
    selector: 'app-restaurant-menu',
    imports: [RouterLink, CurrencyPipe],
    templateUrl: './restaurant-menu.html',
    styleUrl: './restaurant-menu.css',
})
export class RestaurantMenu {
    private readonly api = inject(ApiService);

    readonly id = input.required({ transform: numberAttribute });

    /** undefined while loading, null if the request failed. */
    readonly dishes = toSignal(
        toObservable(this.id).pipe(
            switchMap((id) =>
                this.api.getDishes().pipe(
                    map((dishes) => dishes.filter((dish) => dish.restaurantId === id)),
                    catchError(() => of(null)),
                    startWith(undefined),
                ),
            ),
        ),
    );

    readonly category = signal('');
    readonly minPrice = signal<number | null>(null);
    readonly maxPrice = signal<number | null>(null);
    readonly diet = signal('all');

    readonly categories = computed(() =>
        [...new Set((this.dishes() ?? []).map((dish) => dish.category))].sort(),
    );

    readonly filteredDishes = computed(() => {
        const category = this.category();
        const min = this.minPrice();
        const max = this.maxPrice();
        const diet = this.diet();

        return (this.dishes() ?? []).filter(
            (dish) =>
                (!category || dish.category === category) &&
                (min === null || dish.price >= min) &&
                (max === null || dish.price <= max) &&
                (diet === 'all' || dish.vegetarian === (diet === 'vegetarian')),
        );
    });

    toPrice(value: string): number | null {
        return value === '' ? null : Number(value);
    }

    clearFilters(): void {
        this.category.set('');
        this.minPrice.set(null);
        this.maxPrice.set(null);
        this.diet.set('all');
    }
}