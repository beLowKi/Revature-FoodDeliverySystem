import { Component, inject, signal } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { ApiService } from '../../services/api/api-service';
import { CartSummary } from '../../models/cart-summary.model';

@Component({
    selector: 'app-cart',
    imports: [CurrencyPipe],
    templateUrl: './cart.html',
    styleUrl: './cart.css'
})
export class CartPage {

    private api = inject(ApiService);

    cart = signal<CartSummary | null>(null);
    error = signal('');

    ngOnInit() {
      this.cart.set({
          items: [
              {
                  id: 1,
                  dishId: 1,
                  dishName: 'Vegetable Bowl',
                  quantity: 2,
                  unitPrice: 12.50
              },
              {
                  id: 2,
                  dishId: 3,
                  dishName: 'Margherita Pizza',
                  quantity: 1,
                  unitPrice: 15
              }
          ],
          total: 40
      });
  }
  

    loadCart() {
        this.api.getCart().subscribe({
            next: data => this.cart.set(data),
            error: () => this.error.set('Unable to load cart.')
        });
    }
}