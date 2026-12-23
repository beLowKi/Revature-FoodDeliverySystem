import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { API_URL } from '../api/api-config';
import { AuthService } from './auth-service';

/** Adds the saved JWT to API requests, excluding public authentication endpoints. */
export const authInterceptor: HttpInterceptorFn = (request, next) => {
    const token = inject(AuthService).token();
    const isPublicAuthRequest =
        request.url.endsWith('/api/auth/login') ||
        request.url.endsWith('/api/auth/register');

    if (
        !token ||
        !request.url.startsWith(`${API_URL}/`) ||
        isPublicAuthRequest ||
        request.headers.has('Authorization')
    ) {
        return next(request);
    }

    return next(request.clone({
        setHeaders: { Authorization: `Bearer ${token}` },
    }));
};
