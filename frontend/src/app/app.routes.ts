import { Routes } from '@angular/router';
import { authGuard } from './guard/auth-guard';

export const routes: Routes = [
    {
        path: '',
        pathMatch: 'full',
        loadComponent: () =>
        import('./pages/home/home').then((m) => m.HomePage),
        title: 'Home',
    },
    {
        path: 'restaurants',
        loadComponent: () =>
        import('./pages/restaurants/restaurants').then((m) => m.RestaurantsPage),
        title: 'Restaurants',
        // canActivate: [authGuard]
    },
    {
        path: 'restaurants/:id',
        loadComponent: () =>
        import('./pages/restaurants/restaurant-details').then((m) => m.RestaurantDetails),
        title: 'Restaurant Details'
    },
    {
        path: 'restaurants/:id/dishes',
        loadComponent: () =>
        import('./pages/restaurants/restaurant-menu/restaurant-menu').then((m) => m.RestaurantMenu),
        title: 'Restaurant Menu'
    },
    {
        path: 'login',
        loadComponent: () => import('./pages/login/login').then(m => m.LoginPage),
        title: 'Login'
    },
    {
        path: 'register',
        loadComponent: () => import('./pages/register/register').then(m => m.RegisterPage),
        title: 'Register',
    },
    {
        path: 'cart',
        loadComponent: () =>
            import('./pages/cart/cart').then(m => m.CartPage),
        title: 'Cart'
    },
    {
        path: 'dishes',
        loadComponent: () => import ('./pages/dishes/dishes').then(m => m.Dishes),
        title: 'Dishes',
    },
    {
        path: 'dishes/:id',
        loadComponent: () => import ('./pages/dishes/dish-details/dish-details').then(m => m.DishDetails),
        title: 'Dish Details',
    },
    {
        path: '**',
        loadComponent: () =>
            import('./pages/not-found/not-found')
            .then(m => m.NotFound),
        title: 'Page Not Found'
    },
    
    {
        path: '**',
        redirectTo: '',
    },
    
    
];
