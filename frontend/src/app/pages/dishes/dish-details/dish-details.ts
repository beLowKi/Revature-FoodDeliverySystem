import { Component, signal, inject } from '@angular/core';
import { DishData } from '../../../models/dish.model';
import { RouterLink } from '@angular/router';
import { ApiService } from '../../../services/api/api-service';
import { ActivatedRoute } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
    imports: [CommonModule, RouterLink],
    selector: 'app-dish-details',
    styleUrl: './dish-details.css',
    templateUrl: './dish-details.html',
})
export class DishDetails {
    private route = inject(ActivatedRoute);
    private api = inject(ApiService);

    private id!: number;
    dish = signal<DishData | null>(null);

    constructor() {
        this.id = Number(this.route.snapshot.paramMap.get('id'));
        
        this.api.getDishById(this.id).subscribe((dish: DishData) => {
            this.dish.set(dish);
        })
    }
}
