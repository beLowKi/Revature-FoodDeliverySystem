import { CommonModule } from '@angular/common';
import { Component, computed, inject, signal } from '@angular/core';
import { DishData } from '../../models/dish.model';
import { RouterLink } from '@angular/router';
import { ApiService } from '../../services/api/api-service';
import { distinctUntilChanged } from 'rxjs';

@Component({
    imports: [CommonModule, RouterLink],
    selector: 'app-dishes',
    styleUrl: './dishes.css',
    templateUrl: './dishes.html',
})
export class Dishes {
    dishes = signal<DishData[]>([]);
    private api = inject(ApiService);

    search = signal('');
    category = signal('');
    minPrice = signal<number | null>(null);
    maxPrice = signal<number | null>(null);
    diet = signal('all');

    categories = computed(() =>
        [...new Set(this.dishes().map((dish) => dish.category))].sort(),
    );

    filteredDishes = computed(() => {
        const search = this.search().trim().toLowerCase();
        const category = this.category();
        const min = this.minPrice();
        const max = this.maxPrice();
        const diet = this.diet();

        return this.dishes().filter(
            (dish) =>
                `${dish.name} ${dish.description} ${dish.category}`
            .toLowerCase().includes(search) &&
            (!category || dish.category === category) &&
            (min === null || dish.price >= min) &&
            (max == null || dish.price <= max) &&
            (diet === 'all' || dish.vegetarian === (diet === 'vegetarian')),
        );
    });

    constructor() {
        this.api.getDishes().subscribe((dishes: DishData[]) => {
            this.dishes.set(dishes);
        })
    }

    toPrice(value: string): number | null {
        return value === '' ? null : Number(value);
    }

    clearFilters(): void {
        this.search.set('');
        this.category.set('');
        this.minPrice.set(null);
        this.maxPrice.set(null);
        this.diet.set('all');
    }
}
