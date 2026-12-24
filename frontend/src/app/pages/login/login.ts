import { HttpErrorResponse } from '@angular/common/http';
import { Component, inject, OnInit, signal } from '@angular/core';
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
    username = signal('');

    /** Password entered in the form. */
    password = signal('');

    /** Keeps the session token in local storage after leaving the app. */
    rememberMe = signal(false);

    /** Selects account creation instead of sign-in. */
    isSignup = signal(false);

    /** Prevents duplicate submission while a request is pending. */
    isSubmitting = signal(false);

    /** Validation or request failure shown to the user. */
    errorMessage = signal('');

    /** Confirmation shown after a successful request. */
    successMessage = signal('');

    /** Sends users with an existing session to the home route. */
    ngOnInit(): void {
        if (this.auth.isAuthenticated()) {
            void this.router.navigateByUrl('/');
        }
    }

    /** Switches between login and signup while clearing old feedback. */
    toggleMode(): void {
        this.isSignup.update(isSignup => !isSignup);
        this.errorMessage.set('');
        this.successMessage.set('');
    }

    /** Validates the form and submits the appropriate authentication request. */
    submit(): void {
        this.errorMessage.set('');
        this.successMessage.set('');

        if (!this.username().trim() || !this.password().trim()) {
            this.errorMessage.set('Enter both your username and password.');
            return;
        }

        this.isSubmitting.set(true);
        const signingUp = this.isSignup();
        const request = signingUp
            ? this.api.signup(this.username().trim(), this.password())
            : this.api.login(this.username().trim(), this.password(), this.rememberMe());

        request.pipe(
            timeout({ first: AUTH_REQUEST_TIMEOUT_MS }),
            switchMap(() => this.auth.loadCurrentUser()),
        ).subscribe({
            next: () => {
                this.successMessage.set(signingUp
                    ? 'Your account has been created.'
                    : 'You are signed in.');
                this.isSubmitting.set(false);
                void this.router.navigateByUrl('/');
            },
            error: error => {
                if (error instanceof TimeoutError) {
                    this.errorMessage.set(signingUp
                        ? 'Account creation timed out. The authentication service may be unavailable; try again.'
                        : 'Sign-in timed out. The authentication service may be unavailable; try again.');
                } else if (error instanceof HttpErrorResponse && error.status === 404) {
                    this.errorMessage.set(signingUp
                        ? 'We couldn’t create your account right now. Please try again later.'
                        : 'We couldn’t sign you in right now. Please try again later.');
                } else {
                    this.errorMessage.set(signingUp
                        ? 'Unable to create your account. The authentication service may be unavailable.'
                        : 'Unable to sign in. Check your details and try again.');
                }
                this.isSubmitting.set(false);
            },
        });
    }
}
