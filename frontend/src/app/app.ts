import { Component, inject, OnInit, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { CommonModule } from '@angular/common';
import { AuthService } from './services/auth/auth-service';

@Component({
    imports: [CommonModule, RouterOutlet],
    selector: 'app-root',
    styleUrl: './app.css',
    templateUrl: './app.html',
})
export class App implements OnInit {
    /** Auth service used to restore a remembered session on initial app load. */
    private auth = inject(AuthService);

    protected readonly title = signal('food-delivery-system');

    /** Validates any remembered token before treating the user as signed in. */
    ngOnInit(): void {
        void this.auth.initializeSession();
    }
}
