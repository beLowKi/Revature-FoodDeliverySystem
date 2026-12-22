/** Describes all stored columns for a cart item record. */
export type CartItemData = {

  /** Unique identifier assigned to the cart item. */
  id: number;

  /** Identifier of the user who owns this cart item. */
  userId: number;

  /** Identifier of the dish in the cart. */
  dishId: number;

  /** Number of units of the dish in the cart. */
  quantity: number;
};

/** Describes a new cart item before its identifier is assigned. */
export type NewCartItemData = Omit<CartItemData, 'id'>;

/** Represents a cart item row from the cartItems collection. */
export class CartItem {

  /** Stores the cart item's generated identifier, if assigned. */
  private _id: number | undefined;

  /** Stores the identifier of the user who owns this cart item. */
  private _userId: number;

  /** Stores the identifier of the dish in the cart. */
  private _dishId: number;

  /** Stores the number of units of the dish in the cart. */
  private _quantity: number;

  /** Creates a cart item model from a complete record. */
  constructor(data: CartItemData);

  /** Creates a cart item model before an identifier is assigned. */
  constructor(data: NewCartItemData);

  /** Copies cart item columns into this model. */
  constructor(data: CartItemData | NewCartItemData) {
    this._id = 'id' in data ? data.id : undefined;
    this._userId = data.userId;
    this._dishId = data.dishId;
    this._quantity = data.quantity;
  }

  /** Reads the cart item's identifier. */
  get id(): number | undefined {
    return this._id;
  }

  /** Updates the cart item's identifier. */
  set id(value: number | undefined) {
    this._id = value;
  }

  /** Reads the identifier of the user who owns this cart item. */
  get userId(): number {
    return this._userId;
  }

  /** Updates the identifier of the user who owns this cart item. */
  set userId(value: number) {
    this._userId = value;
  }

  /** Reads the identifier of the dish in the cart. */
  get dishId(): number {
    return this._dishId;
  }

  /** Updates the identifier of the dish in the cart. */
  set dishId(value: number) {
    this._dishId = value;
  }

  /** Reads the number of units of the dish in the cart. */
  get quantity(): number {
    return this._quantity;
  }

  /** Updates the number of units of the dish in the cart. */
  set quantity(value: number) {
    this._quantity = value;
  }
}
