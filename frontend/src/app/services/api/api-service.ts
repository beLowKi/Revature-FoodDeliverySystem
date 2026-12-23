import { inject, Service } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { UserData } from '../../models/user.model';

/** Base URL of backend API */
export const API_URL: string = 'http://localhost:3000';

@Service()
export class ApiService {
    
    private http = inject(HttpClient);

    /**
     * Returns all users' data.
     * *TEST METHOD* May or may not be needed in final app.
     */
    getUsers(): Observable<UserData[]> {
        return this.http.get<UserData[]>(`${API_URL}/users`);
    }
    
}
