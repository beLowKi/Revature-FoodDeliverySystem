import { HttpErrorResponse } from '@angular/common/http';
import { Component, inject, OnInit, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { switchMap, TimeoutError, timeout } from 'rxjs';
import { ApiService } from '../../services/api/api-service';
import { AUTH_REQUEST_TIMEOUT_MS, AuthService } from '../../services/auth/auth-service';

/** Displays the login form and its matching account-creation mode. */
@Component({
    imports: [FormsModule, RouterLink],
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

    /** Email address entered in the form. */
    email = signal('');

    /** Password entered in the form. */
    password = signal('');

    /** Keeps the session token in local storage after leaving the app. */
    rememberMe = signal(false);

    /** Prevents duplicate submission while a request is pending. */
    isSubmitting = signal(false);

    /** Validation or request failure shown to the user. */
    errorMessage = signal('');

    /** Confirmation shown after a successful request. */
    successMessage = signal('');

    /** Whether the user has attempted to submit the login form. */
    hasSubmitted = signal(false);

    /** Tracks fields the user has left at least once. */
    private touchedFields = new Set<'email' | 'password'>();

    /** Marks a login field as touched after the user leaves it. */
    markTouched(field: 'email' | 'password'): void {
        this.touchedFields.add(field);
    }

    /** Describes the current email validation failure, if any. */
    emailError(): string {
        if (!this.hasSubmitted() && !this.touchedFields.has('email')) return '';
        if (!this.email().trim()) return 'Email is required.';
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(this.email().trim())) {
            return 'Enter a valid email address.';
        }
        return '';
    }

    /** Describes the current password validation failure, if any. */
    passwordError(): string {
        return (this.hasSubmitted() || this.touchedFields.has('password')) && !this.password().trim()
            ? 'Password is required.'
            : '';
    }

    /** Sends users with an existing session to the home route. */
    ngOnInit(): void {
        if (this.auth.isAuthenticated()) {
            void this.router.navigateByUrl('/');
        }
    }

    /** Validates the form and submits the login request. */
    submit(): void {
        this.hasSubmitted.set(true);
        this.errorMessage.set('');
        this.successMessage.set('');

        if (this.emailError() || this.passwordError()) {
            this.errorMessage.set('Please correct the highlighted fields.');
            return;
        }

        this.isSubmitting.set(true);
        const request = this.api.login(this.email().trim(), this.password(), this.rememberMe());

        request.pipe(
            timeout({ first: AUTH_REQUEST_TIMEOUT_MS }),
            switchMap(() => this.auth.loadCurrentUser()),
        ).subscribe({
            next: () => {
                this.successMessage.set('You are signed in.');
                this.isSubmitting.set(false);
                void this.router.navigateByUrl('/');
            },
            error: error => {
                if (error instanceof TimeoutError) {
                    this.errorMessage.set('Sign-in timed out. The authentication service may be unavailable; try again.');
                } else if (error instanceof HttpErrorResponse && error.status === 404) {
                    this.errorMessage.set('We couldn’t sign you in right now. Please try again later.');
                } else {
                    this.errorMessage.set('Unable to sign in. Check your details and try again.');
                }
                this.isSubmitting.set(false);
            },
        });
    }
}
