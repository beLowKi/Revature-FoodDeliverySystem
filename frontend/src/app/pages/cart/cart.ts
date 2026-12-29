import { Component, inject, signal } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { ApiService } from '../../services/api/api-service';
import { CartSummary, CartDisplayItem } from '../../models/cart-summary.model';
@Component({
    selector: 'app-cart',
    imports: [CurrencyPipe],
    templateUrl: './cart.html',
    styleUrl: './cart.css'
})
export class CartPage {
    private api = inject(ApiService);
    // Change to false when the backend is ready
    private previewMode = true;
    cart = signal<CartSummary | null>(null);
    error = signal('');
    ngOnInit() {
        if (this.previewMode) {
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
        } else {
            this.loadCart();
        }
    }
    // GET: Retrieve cart
    loadCart() {
        this.error.set('');
        this.api.getCart().subscribe({
            next: data => this.cart.set(data),
            error: () => this.error.set('Unable to load cart.')
        });
    }
    // PUT: Change quantity
    changeQuantity(id: number, change: number) {
        const currentCart = this.cart();
        if (!currentCart) return;
        const item = currentCart.items.find(item => item.id === id);
        if (!item) return;
        const quantity = item.quantity + change;
        if (quantity < 1) return;
        if (this.previewMode) {
            const items = currentCart.items.map(item =>
                item.id === id
                    ? { ...item, quantity }
                    : item
            );
            this.updateTotal(items);
        } else {
            this.api.updateCartItem(id, quantity).subscribe({
                next: () => this.loadCart(),
                error: () => this.error.set('Unable to update quantity.')
            });
        }
    }
    // DELETE: Remove an item
    removeItem(id: number) {
        const currentCart = this.cart();
        if (!currentCart) return;
        if (this.previewMode) {
            const items = currentCart.items.filter(
                item => item.id !== id
            );
            this.updateTotal(items);
        } else {
            this.api.removeCartItem(id).subscribe({
                next: () => this.loadCart(),
                error: () => this.error.set('Unable to remove item.')
            });
        }
    }
    // Calculate total for preview mode
    updateTotal(items: CartDisplayItem[]) {
        const total = items.reduce(
            (sum, item) => sum + item.unitPrice * item.quantity,
            0
        );
        this.cart.set({ items, total });
    }
}
