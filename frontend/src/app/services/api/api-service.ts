import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { NewUserData, UserData } from '../../models/user.model';
import { Observable, ObservedValuesFromArray, tap } from 'rxjs';
import { RestaurantData } from '../../models/restaurant.model';
import { DishData } from '../../models/dish.model';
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

    /** Returns dish data from the mock API */
    getDishes(): Observable<DishData[]> {
        return this.http.get<DishData[]>(`${API_URL}/dishes`);
    }

    getDishById(id: number) : Observable<DishData> {
        return this.http.get<DishData>(`${API_URL}/dishes/${id}`);
    }
      
    /** Cart summary */ 
    getCart() {
        return this.http.get<CartSummary>(`${API_URL}/api/cart`);
    }
    
    /** Returns a single restaurant record by ID. */
    getRestaurantById(id: number): Observable<RestaurantData> {
        return this.http.get<RestaurantData>(`${API_URL}/restaurants/${id}`);
    }
    addCartItem(dishId: number, quantity: number) {
        return this.http.post(
            `${API_URL}/api/cart/items`,
            { dishId, quantity }
        );
    }
    
    updateCartItem(id: number, quantity: number) {
        return this.http.put(
            `${API_URL}/api/cart/items/${id}`,
            { quantity }
        );
    }
    
    removeCartItem(id: number) {
        return this.http.delete(
            `${API_URL}/api/cart/items/${id}`
        );
    }

}
