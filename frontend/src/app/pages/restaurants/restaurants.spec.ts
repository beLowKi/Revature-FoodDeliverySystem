import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { of } from 'rxjs';
import { RestaurantData } from '../../models/restaurant.model';
import { ApiService } from '../../services/api/api-service';
import { RestaurantsPage } from './restaurants';

const restaurantRecords: RestaurantData[] = [
  {
    id: 1,
    name: 'Green Garden',
    description: 'Fresh seasonal salads and vegetable bowls.',
    cuisine: 'Healthy',
    rating: 4.7,
    deliveryTimeMinutes: 25,
    deliveryFee: 2.5,
    address: '100 Market Street, Austin, TX',
    imageUrl: '/green-garden.jpg',
    active: true,
  },
  {
    id: 2,
    name: 'Little Napoli',
    description: 'Classic Italian pizza and pasta.',
    cuisine: 'Italian',
    rating: 4.5,
    deliveryTimeMinutes: 35,
    deliveryFee: 3,
    address: '210 Congress Avenue, Austin, TX',
    imageUrl: '/little-napoli.jpg',
    active: true,
  },
  {
    id: 3,
    name: 'Spice Route',
    description: 'Indian favorites with fresh naan.',
    cuisine: 'Indian',
    rating: 4.8,
    deliveryTimeMinutes: 30,
    deliveryFee: 2,
    address: '88 Red River Street, Austin, TX',
    imageUrl: '/spice-route.jpg',
    active: true,
  },
  {
    id: 4,
    name: 'Budget Bites',
    description: 'Affordable Italian comfort food.',
    cuisine: 'Italian',
    rating: 3.8,
    deliveryTimeMinutes: 40,
    deliveryFee: 1,
    address: '12 East Street, Austin, TX',
    imageUrl: '/budget-bites.jpg',
    active: true,
  },
  {
    id: 5,
    name: 'Closed Cafe',
    description: 'Currently unavailable.',
    cuisine: 'Cafe',
    rating: 5,
    deliveryTimeMinutes: 20,
    deliveryFee: 0,
    address: '5 West Street, Austin, TX',
    imageUrl: '/closed-cafe.jpg',
    active: false,
  },
];

function renderedRestaurantNames(fixture: ComponentFixture<RestaurantsPage>): string[] {
  const headings = fixture.nativeElement.querySelectorAll(
    '.restaurant-heading h2',
  ) as NodeListOf<HTMLHeadingElement>;
  return Array.from(headings, (heading) => heading.textContent?.trim() ?? '');
}

describe('RestaurantsPage', () => {
  let fixture: ComponentFixture<RestaurantsPage>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RestaurantsPage],
      providers: [
        provideRouter([]),
        { provide: ApiService, useValue: { getRestaurants: () => of(restaurantRecords) } },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(RestaurantsPage);
    fixture.detectChanges();
  });

  it('shows active restaurants and excludes unavailable ones', () => {
    expect(renderedRestaurantNames(fixture)).toEqual([
      'Green Garden',
      'Little Napoli',
      'Spice Route',
      'Budget Bites',
    ]);
  });

  it('searches restaurant names, cuisines, and descriptions without case sensitivity', () => {
    const search = fixture.nativeElement.querySelector('input[type="search"]') as HTMLInputElement;
    search.value = 'NAAN';
    search.dispatchEvent(new Event('input'));
    fixture.detectChanges();

    expect(renderedRestaurantNames(fixture)).toEqual(['Spice Route']);
  });

  it('combines cuisine and minimum-rating filters and clears them together', () => {
    const cuisineButtons = fixture.nativeElement.querySelectorAll(
      '.cuisine-filters button',
    ) as NodeListOf<HTMLButtonElement>;
    const italianButton = Array.from(cuisineButtons).find(
      (button) => button.textContent?.trim() === 'Italian',
    )!;
    italianButton.click();

    const rating = fixture.nativeElement.querySelector('.rating-filter select') as HTMLSelectElement;
    rating.value = '4.5';
    rating.dispatchEvent(new Event('change'));
    fixture.detectChanges();

    expect(renderedRestaurantNames(fixture)).toEqual(['Little Napoli']);

    const clearButton = fixture.nativeElement.querySelector('button.btn-link') as HTMLButtonElement;
    clearButton.click();
    fixture.detectChanges();

    expect((fixture.nativeElement.querySelector('input[type="search"]') as HTMLInputElement).value)
      .toBe('');
    expect(rating.value).toBe('0');
    expect(renderedRestaurantNames(fixture)).toHaveLength(4);
  });
});
