import { CommonModule } from '@angular/common';
import { Component, inject, signal } from '@angular/core';
import { DishData } from '../../models/dish.model';
import { RouterLink } from '@angular/router';
import { ApiService } from '../../services/api/api-service';

@Component({
    imports: [CommonModule, RouterLink],
    selector: 'app-dishes',
    styleUrl: './dishes.css',
    templateUrl: './dishes.html',
})
export class Dishes {
    dishes = signal<DishData[]>([]);
    private api = inject(ApiService);

    constructor() {
        this.api.getDishes().subscribe((dishes: DishData[]) => {
            this.dishes.set(dishes);
        })
    }
}
