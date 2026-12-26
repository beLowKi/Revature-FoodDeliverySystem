import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { of } from 'rxjs';
import { DishData } from '../../models/dish.model';
import { ApiService } from '../../services/api/api-service';
import { Dishes } from './dishes';

const dishRecords: DishData[] = [
  {
    id: 1,
    restaurantId: 1,
    name: 'Roasted Vegetable Bowl',
    description: 'Seasonal roasted vegetables, quinoa, greens, and tahini dressing.',
    category: 'Bowls',
    price: 12.5,
    vegetarian: true,
    imageUrl: 'https://myhomemaderecipe.com/assets/images/Easy-Roasted-Vegetable-Quinoa-Bowl-hero.jpg?w=768',
    available: true,
  },
  {
    id: 2,
    restaurantId: 1,
    name: 'Grilled Chicken Salad',
    description: 'Grilled chicken, mixed greens, avocado, and lemon dressing.',
    category: 'Salads',
    price: 14,
    vegetarian: false,
    imageUrl: 'https://rachelcooking.com/wp-content/uploads/2026/02/Grilled-Chicken-Avocado-Salad-2.jpeg',
    available: true,
  },
  {
    id: 3,
    restaurantId: 2,
    name: 'Margherita Pizza',
    description: 'Tomato, mozzarella, basil, and olive oil.',
    category: 'Pizza',
    price: 15,
    vegetarian: true,
    imageUrl: 'https://static.vecteezy.com/system/resources/previews/020/222/733/large_2x/italian-pizza-margherita-with-tomato-sauce-mozzarella-cheese-basil-on-a-dark-concrete-background-pizza-recipe-and-menu-free-photo.jpg',
    available: true,
  },
  {
    id: 4,
    restaurantId: 2,
    name: 'Penne Arrabbiata',
    description: 'Penne pasta with a spicy tomato and garlic sauce.',
    category: 'Pasta',
    price: 13.5,
    vegetarian: true,
    imageUrl: 'https://easyrecipesideas.com/wp-content/uploads/2025/10/Untitled-design-35.jpg',
    available: true,
  },
  {
    id: 5,
    restaurantId: 3,
    name: 'Chicken Tikka Masala',
    description: 'Tandoor-cooked chicken in a creamy spiced tomato sauce.',
    category: 'Curry',
    price: 16,
    vegetarian: false,
    imageUrl: 'https://annapurnaexpress.prixacdn.net/media/albums/chicken_tikka_RdBp6kS7Jz.jpg',
    available: true,
  },
  {
    id: 6,
    restaurantId: 3,
    name: 'Chana Masala',
    description: 'Chickpeas simmered with tomato, onion, and spices.',
    category: 'Curry',
    price: 13,
    vegetarian: true,
    imageUrl: 'https://pipingpotcurry.com/wp-content/uploads/2019/04/Instant-Pot-Chana-Masala-.Chole_.jpg',
    available: true,
  },
];

async function createPage(records: DishData[]): Promise<ComponentFixture<Dishes>> {
  await TestBed.configureTestingModule({
    imports: [Dishes],
    providers: [
      provideRouter([]),
      { provide: ApiService, useValue: { getDishes: () => of(records) } },
    ],
  }).compileComponents();

  const fixture = TestBed.createComponent(Dishes);
  fixture.detectChanges();
  return fixture;
}

function elements(fixture: ComponentFixture<Dishes>, selector: string): HTMLElement[] {
  return Array.from((fixture.nativeElement as HTMLElement).querySelectorAll<HTMLElement>(selector));
}

function text(fixture: ComponentFixture<Dishes>, selector: string): string[] {
  return elements(fixture, selector).map((element) => element.textContent?.trim() ?? '');
}

describe('Dishes', () => {
  it('shows every dish from all restaurants', async () => {
    const fixture = await createPage(dishRecords);

    expect(text(fixture, '.dish h2')).toEqual(dishRecords.map((dish) => dish.name));
  });

  it('shows formatted prices and vegetarian labels', async () => {
    const fixture = await createPage(dishRecords);

    expect(text(fixture, '.price')).toEqual([
      '$12.50',
      '$14.00',
      '$15.00',
      '$13.50',
      '$16.00',
      '$13.00',
    ]);
    expect(elements(fixture, '.vegetarian')).toHaveLength(4);
  });

  it('uses each image URL unchanged', async () => {
    const fixture = await createPage(dishRecords);

    const sources = elements(fixture, '.dish img').map((image) => image.getAttribute('src'));
    expect(sources).toEqual(dishRecords.map((dish) => dish.imageUrl));
  });

  it('links each available dish to the cart', async () => {
    const fixture = await createPage(dishRecords);

    const links = elements(fixture, '.dish a.cart-button');
    expect(links).toHaveLength(6);
    expect(links.every((link) => link.getAttribute('href') === '/cart')).toBe(true);
  });

  it('marks unavailable dishes and hides their cart button', async () => {
    const fixture = await createPage([{ ...dishRecords[0], available: false }]);

    expect(elements(fixture, '.dish.unavailable')).toHaveLength(1);
    expect(elements(fixture, 'a.cart-button')).toHaveLength(0);
    expect(text(fixture, '.meta')[0]).toContain('Currently unavailable');
  });

  it('shows a message when there are no dishes', async () => {
    const fixture = await createPage([]);

    expect(text(fixture, '.grid li')).toEqual(['No dishes to show.']);
  });
});