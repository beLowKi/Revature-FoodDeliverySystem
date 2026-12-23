import { CurrencyPipe } from '@angular/common';
import { Component, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { RestaurantData } from '../../models/restaurant.model';
import { ApiService } from '../../services/api/api-service';

@Component({
  selector: 'app-restaurants-page',
  imports: [CurrencyPipe, RouterLink],
  templateUrl: './restaurants.html',
  styleUrl: './restaurants.css',
})
export class RestaurantsPage {
  private readonly api = inject(ApiService);

  readonly restaurants = signal<RestaurantData[]>([]);
  readonly loading = signal(true);
  readonly loadFailed = signal(false);
  readonly query = signal('');
  readonly selectedCuisine = signal('All');
  readonly cuisines = computed(() => [
    'All',
    ...new Set(this.restaurants().map((restaurant) => restaurant.cuisine)),
  ]);
  readonly filteredRestaurants = computed(() => {
    const normalizedQuery = this.query().trim().toLowerCase();
    const cuisine = this.selectedCuisine();

    return this.restaurants().filter((restaurant) => {
      const matchesCuisine = cuisine === 'All' || restaurant.cuisine === cuisine;
      const matchesQuery = `${restaurant.name} ${restaurant.cuisine} ${restaurant.description}`
        .toLowerCase()
        .includes(normalizedQuery);
      return restaurant.active && matchesCuisine && matchesQuery;
    });
  });

  constructor() {
    this.loadRestaurants();
  }

  loadRestaurants(): void {
    this.loading.set(true);
    this.loadFailed.set(false);
    this.api.getRestaurants().subscribe({
      next: (restaurants) => {
        this.restaurants.set(restaurants);
        this.loading.set(false);
      },
      error: () => {
        this.loadFailed.set(true);
        this.loading.set(false);
      },
    });
  }

  updateQuery(event: Event): void {
    this.query.set((event.target as HTMLInputElement).value);
  }
}
