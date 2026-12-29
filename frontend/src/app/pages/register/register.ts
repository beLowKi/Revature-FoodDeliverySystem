import { HttpErrorResponse } from '@angular/common/http';
import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { switchMap, TimeoutError, timeout } from 'rxjs';
import { NewUserData } from '../../models/user.model';
import { AUTH_REQUEST_TIMEOUT_MS, AuthService } from '../../services/auth/auth-service';
import { CommonModule } from '@angular/common';

/** Provides the account registration form for new users. */
@Component({
    imports: [CommonModule, FormsModule, RouterLink],
    selector: 'app-register-page',
    templateUrl: './register.html',
    styleUrl: '../login/login.css',
})
export class RegisterPage {
    /** Loads the user's safe profile after successful registration. */
    private auth = inject(AuthService);

    /** Navigates to the home route after successful registration. */
    private router = inject(Router);

    /** New-user fields collected by the registration form. */
    userModel: NewUserData = {
        name: '',
        email: '',
        password: '',
        phone: '',
        address: '',
        city: '',
        postalCode: '',
    };

    /** Prevents duplicate submission while registration is pending. */
    isSubmitting = signal(false);

    /** Validation or registration error shown to the user. */
    errorMessage = signal('');

    /** Confirmation shown after successful registration. */
    successMessage = signal('');

    /** Whether the user has attempted to submit the registration form. */
    hasSubmitted = signal(false);

    /** Tracks registration fields the user has left at least once. */
    private touchedFields = new Set<keyof NewUserData>();

    /** Marks a registration field as touched after the user leaves it. */
    markTouched(field: keyof NewUserData): void {
        this.touchedFields.add(field);
    }

    /** Describes the current validation failure for a registration field. */
    fieldError(field: keyof NewUserData): string {
        // Unsubmitted form + untouched field = no error regardless of value
        if (!this.hasSubmitted() && !this.touchedFields.has(field)) return '';

        const value = this.userModel[field];
        if (!value.trim()) return `${this.fieldLabel(field)} is required.`;

        // Email
        if (field === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim())) {
            return 'Enter a valid email address.';
        }

        // Phone number
        if (field === 'phone' && !/^[0-9]{10}$/.test(value.trim())) {
            return 'Enter exactly 10 digits (0–9) for your phone number.';
        }

        // Password shows the current failing requirement instead of all at once
        if (field === 'password') {
            const password = value.trim();
            const requirements: string[] = [];
            if (password.length < 8) requirements.push('at least 8 characters');
            if (!/[0-9]/.test(password)) requirements.push('at least one digit (0–9)');
            if (!/[^\p{L}\p{N}\s]/u.test(password)) {
                requirements.push('at least one visible non-alphanumeric symbol');
            }
            if (requirements.length) return `Password must contain ${requirements.join(', and ')}.`;
        }

        return '';
    }

    /** Returns the friendly label used in required-field messages. */
    private fieldLabel(field: keyof NewUserData): string {
        return field === 'postalCode'
            ? 'Postal code'
            : field.charAt(0).toUpperCase() + field.slice(1);
    }

    /** Returns the always-visible requirement tooltip for a field. */
    fieldRequirement(field: keyof NewUserData): string {
        if (field === 'email') return 'Enter a valid email address.';

        if (field === 'phone')
            return 'Enter exactly 10 digits (0–9) after trimming whitespace; do not include punctuation.';

        if (field === 'password') {
            return 'Use at least 8 characters, including one digit (0–9) and one visible non-alphanumeric symbol.';
        }

        return `${this.fieldLabel(field)} is required.`;
    }

    /** Validates and submits the complete new-user record. */
    submit(): void {
        this.hasSubmitted.set(true);
        this.errorMessage.set('');
        this.successMessage.set('');

        // Checks whether any field has an error
        const fields: Array<keyof NewUserData> = [
            'name',
            'email',
            'password',
            'phone',
            'address',
            'city',
            'postalCode',
        ];
        if (fields.some((field) => this.fieldError(field))) {
            this.errorMessage.set('Please correct the highlighted fields.');
            return;
        }

        this.isSubmitting.set(true);
        const newUser: NewUserData = { ...this.userModel };

        // Attempts to register new user. On success, it redirects to home page.
        this.auth
            .register(newUser)
            .pipe(
                timeout({ first: AUTH_REQUEST_TIMEOUT_MS }),
                switchMap(() => this.auth.loadCurrentUser()),
            )
            .subscribe({
                next: () => {
                    this.successMessage.set('Your account has been created.');
                    this.isSubmitting.set(false);
                    void this.router.navigateByUrl('/');
                },
                error: (error) => {
                    if (error instanceof TimeoutError) {
                        this.errorMessage.set('Account creation timed out. Please try again.');
                    } else if (error instanceof HttpErrorResponse && error.status === 404) {
                        this.errorMessage.set(
                            'We couldn’t create your account right now. Please try again later.',
                        );
                    } else {
                        this.errorMessage.set(
                            'Unable to create your account. Please check your details and try again.',
                        );
                    }
                    this.isSubmitting.set(false);
                },
            });
    }
}
