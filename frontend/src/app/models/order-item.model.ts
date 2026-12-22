/** Describes all stored columns for an order item record. */
export type OrderItemData = {

  /** Unique identifier assigned to the order item. */
  id: number;

  /** Identifier of the order containing this item. */
  orderId: number;

  /** Identifier of the dish included in the order. */
  dishId: number;

  /** Number of units of the dish in the order. */
  quantity: number;

  /** Price per unit recorded when the order was placed. */
  unitPrice: number;
};

/** Describes a new order item before its identifier is assigned. */
export type NewOrderItemData = Omit<OrderItemData, 'id'>;

/** Represents an order item row from the orderItems collection. */
export class OrderItem {

  /** Stores the order item's generated identifier, if assigned. */
  private _id: number | undefined;

  /** Stores the identifier of the order containing this item. */
  private _orderId: number;

  /** Stores the identifier of the dish included in the order. */
  private _dishId: number;

  /** Stores the number of units of the dish in the order. */
  private _quantity: number;

  /** Stores the price per unit recorded when the order was placed. */
  private _unitPrice: number;

  /** Creates an order item model from a complete record. */
  constructor(data: OrderItemData);

  /** Creates an order item model before an identifier is assigned. */
  constructor(data: NewOrderItemData);

  /** Copies order item columns into this model. */
  constructor(data: OrderItemData | NewOrderItemData) {
    this._id = 'id' in data ? data.id : undefined;
    this._orderId = data.orderId;
    this._dishId = data.dishId;
    this._quantity = data.quantity;
    this._unitPrice = data.unitPrice;
  }

  /** Reads the order item's identifier. */
  get id(): number | undefined {
    return this._id;
  }

  /** Updates the order item's identifier. */
  set id(value: number | undefined) {
    this._id = value;
  }

  /** Reads the identifier of the order containing this item. */
  get orderId(): number {
    return this._orderId;
  }

  /** Updates the identifier of the order containing this item. */
  set orderId(value: number) {
    this._orderId = value;
  }

  /** Reads the identifier of the dish included in the order. */
  get dishId(): number {
    return this._dishId;
  }

  /** Updates the identifier of the dish included in the order. */
  set dishId(value: number) {
    this._dishId = value;
  }

  /** Reads the number of units of the dish in the order. */
  get quantity(): number {
    return this._quantity;
  }

  /** Updates the number of units of the dish in the order. */
  set quantity(value: number) {
    this._quantity = value;
  }

  /** Reads the unit price recorded when the order was placed. */
  get unitPrice(): number {
    return this._unitPrice;
  }

  /** Updates the unit price recorded when the order was placed. */
  set unitPrice(value: number) {
    this._unitPrice = value;
  }
}
