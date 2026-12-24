import { HttpClient } from '@angular/common/http';
import { computed, inject, Service, signal } from '@angular/core';
import { Router } from '@angular/router';
import { catchError, firstValueFrom, map, Observable, tap, throwError, timeout } from 'rxjs';
import { NewUserData, UserData } from '../../models/user.model';
import { API_URL } from '../api/api-config';

/** Maximum wait time for an authentication-related HTTP request. */
export const AUTH_REQUEST_TIMEOUT_MS = 10_000;

/** Safe user fields retained by the frontend after authentication. */
export type AuthUser = Pick<UserData, 'id' | 'name' | 'email'>;

/** Response returned by the authentication endpoint. */
export type AuthResponse = {
    /** JWT used to authorize later API requests. */
    token: string;

    /** Safe user profile returned alongside the token, when provided by the API. */
    user?: AuthUser;
};

/** Owns the browser's authentication token, user profile, and session restoration. */
@Service()
export class AuthService {
    /** Browser storage key used for the JWT. */
    private readonly tokenStorageKey = 'authToken';

    /** Browser storage key used for the non-sensitive profile cache. */
    private readonly userStorageKey = 'authUser';

    /** Browser storage key that records an explicit Remember Me choice. */
    private readonly rememberMeStorageKey = 'rememberMe';

    /** HTTP client used to validate a saved session with the backend. */
    private http = inject(HttpClient);

    /** Router used to send users back to login when session restoration fails. */
    private router = inject(Router);

    /** Current JWT, restored from browser storage when the app starts. */
    readonly token = signal<string | null>(this.readStoredToken());

    /** Current user's safe profile fields, restored from browser storage. */
    readonly user = signal<AuthUser | null>(this.readStoredUser());

    /** Indicates whether a JWT is currently held for this app session. */
    readonly isLoggedIn = computed(() => this.token() !== null);

    /** Indicates that startup session restoration has completed. */
    readonly sessionInitializationComplete = signal(false);

    /** Whether the current session is allowed to survive leaving the app. */
    private persistSession = signal(this.token() !== null);

    constructor() {
        if (!this.token() && typeof localStorage !== 'undefined') {
            localStorage.removeItem(this.userStorageKey);
            this.user.set(null);
        }
    }

    /** Saves the JWT in memory and persists it only when Remember Me is checked. */
    setToken(token: string, rememberMe = false): void {
        this.token.set(token);
        this.user.set(null);
        this.persistSession.set(rememberMe);

        if (typeof localStorage === 'undefined') {
            return;
        }

        localStorage.removeItem(this.userStorageKey);
        if (rememberMe) {
            localStorage.setItem(this.tokenStorageKey, token);
            localStorage.setItem(this.rememberMeStorageKey, 'true');
        } else {
            localStorage.removeItem(this.tokenStorageKey);
            localStorage.removeItem(this.rememberMeStorageKey);
        }
    }

    /** Removes the current token and cached profile from memory and browser storage. */
    clearSession(): void {
        this.token.set(null);
        this.user.set(null);
        this.persistSession.set(false);

        if (typeof localStorage !== 'undefined') {
            localStorage.removeItem(this.tokenStorageKey);
            localStorage.removeItem(this.userStorageKey);
            localStorage.removeItem(this.rememberMeStorageKey);
        }
    }

    /** Fetches the authenticated user's safe profile using the saved Bearer token. */
    loadCurrentUser(): Observable<AuthUser> {
        return this.http.get<AuthUser>(`${API_URL}/api/auth/me`).pipe(
            timeout({ first: AUTH_REQUEST_TIMEOUT_MS }),
            map((user) => ({ id: user.id, name: user.name, email: user.email })),
            tap((user) => {
                this.user.set(user);

                if (typeof localStorage !== 'undefined') {
                    if (this.persistSession()) {
                        localStorage.setItem(this.userStorageKey, JSON.stringify(user));
                    } else {
                        localStorage.removeItem(this.userStorageKey);
                    }
                }
            }),
            catchError((error) => {
                this.clearSession();
                return throwError(() => error);
            }),
        );
    }

    /** Validates a remembered token once at startup and redirects on failure. */
    async initializeSession(): Promise<void> {
        this.sessionInitializationComplete.set(false);

        if (!this.token()) {
            this.sessionInitializationComplete.set(true);
            return;
        }

        try {
            await firstValueFrom(this.loadCurrentUser());
        } catch {
            await this.router.navigateByUrl('/login');
        } finally {
            this.sessionInitializationComplete.set(true);
        }
    }

    /** Reads the previously remembered JWT when browser storage is available. */
    private readStoredToken(): string | null {
        if (typeof localStorage === 'undefined') {
            return null;
        }

        const rememberMe = localStorage.getItem(this.rememberMeStorageKey) === 'true';
        const token = localStorage.getItem(this.tokenStorageKey);
        if (!rememberMe || !token) {
            localStorage.removeItem(this.tokenStorageKey);
            localStorage.removeItem(this.userStorageKey);
            localStorage.removeItem(this.rememberMeStorageKey);
            return null;
        }

        return token;
    }

    /** Reads and sanitizes the previously cached profile when available. */
    private readStoredUser(): AuthUser | null {
        if (typeof localStorage === 'undefined') {
            return null;
        }

        try {
            const user = JSON.parse(
                localStorage.getItem(this.userStorageKey) ?? 'null',
            ) as AuthUser | null;
            return user ? { id: user.id, name: user.name, email: user.email } : null;
        } catch {
            localStorage.removeItem(this.userStorageKey);
            return null;
        }
    }

    /**
     * Authenticates a user and saves the JWT according to the Remember Me choice.
     */
    login(email: string, password: string, rememberMe = false): Observable<AuthResponse> {
        return this.http
            .post<AuthResponse>(`${API_URL}/api/auth/login`, { email, password })
            .pipe(tap((response) => this.setToken(response.token, rememberMe)));
    }

    /**
     * Registers a user with the complete creation payload.
     */
    register(userData: NewUserData): Observable<AuthResponse> {
        return this.http
            .post<AuthResponse>(`${API_URL}/api/auth/register`, userData)
            .pipe(tap((response) => this.setToken(response.token)));
    }
}
