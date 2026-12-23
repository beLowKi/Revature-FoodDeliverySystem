import { Component, inject, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { switchMap, TimeoutError, timeout } from 'rxjs';
import { ApiService } from '../../services/api/api-service';
import { AUTH_REQUEST_TIMEOUT_MS, AuthService } from '../../services/auth/auth-service';

/** Displays the login form and its matching account-creation mode. */
@Component({
    imports: [FormsModule],
    selector: 'app-login',
    styleUrl: './login.css',
    templateUrl: './login.html',
})
export class LoginPage implements OnInit {
    /** API used to submit authentication and account-creation requests. */
    private api = inject(ApiService);

    /** Provides the current session status. */
    private auth = inject(AuthService);

    /** Navigates to the home route after authentication. */
    private router = inject(Router);

    /** Username entered in the form. */
    username = '';

    /** Password entered in the form. */
    password = '';

    /** Keeps the session token in local storage after leaving the app. */
    rememberMe = false;

    /** Selects account creation instead of sign-in. */
    isSignup = false;

    /** Prevents duplicate submission while a request is pending. */
    isSubmitting = false;

    /** Validation or request failure shown to the user. */
    errorMessage = '';

    /** Confirmation shown after a successful request. */
    successMessage = '';

    /** Sends users with an existing session to the home route. */
    ngOnInit(): void {
        if (this.auth.isAuthenticated()) {
            void this.router.navigateByUrl('/');
        }
    }

    /** Switches between login and signup while clearing old feedback. */
    toggleMode(): void {
        this.isSignup = !this.isSignup;
        this.errorMessage = '';
        this.successMessage = '';
    }

    /** Validates the form and submits the appropriate authentication request. */
    submit(): void {
        this.errorMessage = '';
        this.successMessage = '';

        if (!this.username.trim() || !this.password.trim()) {
            this.errorMessage = 'Enter both your username and password.';
            return;
        }

        this.isSubmitting = true;
        const signingUp = this.isSignup;
        const request = signingUp
            ? this.api.signup(this.username.trim(), this.password)
            : this.api.login(this.username.trim(), this.password, this.rememberMe);

        request.pipe(
            timeout({ first: AUTH_REQUEST_TIMEOUT_MS }),
            switchMap(() => this.auth.loadCurrentUser()),
        ).subscribe({
            next: () => {
                this.successMessage = signingUp
                    ? 'Your account has been created.'
                    : 'You are signed in.';
                this.isSubmitting = false;
                void this.router.navigateByUrl('/');
            },
            error: error => {
                if (error instanceof TimeoutError) {
                    this.errorMessage = signingUp
                        ? 'Account creation timed out. The authentication service may be unavailable; try again.'
                        : 'Sign-in timed out. The authentication service may be unavailable; try again.';
                } else {
                    this.errorMessage = signingUp
                        ? 'Unable to create your account. The authentication service may be unavailable.'
                        : 'Unable to sign in. Check your details and try again.';
                }
                this.isSubmitting = false;
            },
        });
    }
}
