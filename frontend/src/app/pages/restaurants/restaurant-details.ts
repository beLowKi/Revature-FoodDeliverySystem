import { CurrencyPipe, DecimalPipe } from '@angular/common';
import { Component, inject, input, numberAttribute} from '@angular/core';
import { RouterLink} from '@angular/router';
import { toObservable, toSignal } from '@angular/core/rxjs-interop';
import { catchError, of, switchMap } from 'rxjs';
import { RestaurantData } from '../../models/restaurant.model';
import { ApiService } from '../../services/api/api-service';

@Component({
    imports: [RouterLink, DecimalPipe, CurrencyPipe],
    selector: 'app-restaurant-details',
    styleUrl: './restaurant-details.css',
    templateUrl: './restaurant-details.html',
})
export class RestaurantDetails {
    private readonly api = inject(ApiService);
    
    id = input.required({ transform: numberAttribute });
    
    readonly restaurant = toSignal(
        toObservable(this.id).pipe(
            switchMap((id) => {
                if (Number.isNaN(id)) {
                    return of(null);
                }
                return this.api.getRestaurantById(id).pipe(
                    catchError(() => of(null))
                );
            })
        ),
        { initialValue: null }
    );
}
