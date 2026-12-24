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
  readonly minimumRating = signal(0);
  readonly ratingThresholds = [
    { value: 0, label: 'Any rating' },
    { value: 4, label: '4.0+ stars' },
    { value: 4.5, label: '4.5+ stars' },
  ];
  readonly cuisines = computed(() => [
    'All',
    ...new Set(this.restaurants().map((restaurant) => restaurant.cuisine)),
  ]);
  readonly filtersApplied = computed(
    () => this.query().trim() !== '' || this.selectedCuisine() !== 'All' || this.minimumRating() > 0,
  );
  readonly filteredRestaurants = computed(() => {
    const normalizedQuery = this.query().trim().toLowerCase();
    const cuisine = this.selectedCuisine();
    const minimumRating = this.minimumRating();

    return this.restaurants().filter((restaurant) => {
      const matchesCuisine = cuisine === 'All' || restaurant.cuisine === cuisine;
      const matchesQuery = `${restaurant.name} ${restaurant.cuisine} ${restaurant.description}`
        .toLowerCase()
        .includes(normalizedQuery);
      const matchesRating = restaurant.rating >= minimumRating;
      return restaurant.active && matchesCuisine && matchesQuery && matchesRating;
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

  updateMinimumRating(event: Event): void {
    this.minimumRating.set(Number((event.target as HTMLSelectElement).value));
  }

  clearFilters(): void {
    this.query.set('');
    this.selectedCuisine.set('All');
    this.minimumRating.set(0);
  }
}
