import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { Observable, tap } from 'rxjs';
import { UserData } from '../../models/user.model';
import { RestaurantData } from '../../models/restaurant.model';
import { AuthService, AuthUser } from '../auth/auth-service';
import { API_URL } from './api-config';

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
    login(username: string, password: string, rememberMe = false): Observable<AuthResponse> {
        return this.http
            .post<AuthResponse>(`${API_URL}/api/auth/login`, { username, password })
            .pipe(tap(response => this.auth.setToken(response.token, rememberMe)));
    }

    /**
     * Creates an account and keeps the returned JWT for the current app session.
     */
    signup(username: string, password: string): Observable<AuthResponse> {
        return this.http
            .post<AuthResponse>(`${API_URL}/api/auth/register`, { username, password })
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
    
}
