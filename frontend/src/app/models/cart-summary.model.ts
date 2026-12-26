export interface CartDisplayItem {
    id: number;
    dishId: number;
    dishName: string;
    quantity: number;
    unitPrice: number;
}

export interface CartSummary {
    items: CartDisplayItem[];
    total: number;
}