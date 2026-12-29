import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { Observable, tap } from 'rxjs';
import { NewUserData, UserData } from '../../models/user.model';
import { RestaurantData } from '../../models/restaurant.model';
import { AuthService, AuthUser } from '../auth/auth-service';
import { API_URL } from './api-config';
import { CartSummary } from '../../models/cart-summary.model';


export { API_URL } from './api-config';

/** Response returned by the authentication endpoint. */
export type AuthResponse = {
    /** JWT used to authorize later API requests. */
    token: string;

    /** Safe user profile returned alongside the token, when provided by the API. */
    user?: AuthUser;
};

/** Makes HTTP requests to the food-delivery API. */
@Service()
export class ApiService {
    
    /** HTTP client used to send API requests. */
    private http = inject(HttpClient);

    /** Stores authentication state after a successful login or signup. */
    private auth = inject(AuthService);

    /**
     * Authenticates a user and saves the JWT according to the Remember Me choice.
     */
    login(email: string, password: string, rememberMe = false): Observable<AuthResponse> {
        return this.http
            .post<AuthResponse>(`${API_URL}/api/auth/login`, { email, password })
            .pipe(tap(response => this.auth.setToken(response.token, rememberMe)));
    }

    /**
     * Registers a user with the complete creation payload.
     */
    register(userData: NewUserData): Observable<AuthResponse> {
        return this.http
            .post<AuthResponse>(`${API_URL}/api/auth/register`, userData)
            .pipe(tap(response => this.auth.setToken(response.token)));
    }

    /**
     * Returns all users' data.
     * *TEST METHOD* May or may not be needed in final app.
     */
    getUsers(): Observable<UserData[]> {
        return this.http.get<UserData[]>(`${API_URL}/users`);
    }

    /** Returns restaurant records from the mock API. */
    getRestaurants(): Observable<RestaurantData[]> {
        return this.http.get<RestaurantData[]>(`${API_URL}/restaurants`);
    }
    //Cart summary 
    getCart() {
        return this.http.get<CartSummary>(`${API_URL}/api/cart`);
    }
    
    //Adding a dish :
    addCartItem(dishId: number, quantity: number) {
        return this.http.post(
            `${API_URL}/api/cart/items`,
            { dishId, quantity }
        );
    }
    
    //Updating qauntity in cart
    updateCartItem(id: number, quantity: number) {
        return this.http.put(
            `${API_URL}/api/cart/items/${id}`,
            { quantity }
        );
    }

    //Remove an item 
    removeCartItem(id: number) {
        return this.http.delete(
            `${API_URL}/api/cart/items/${id}`
        );
    }
}
