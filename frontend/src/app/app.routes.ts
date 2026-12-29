import { Routes } from '@angular/router';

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
