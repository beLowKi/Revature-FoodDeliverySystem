/** Describes all stored columns for an order record. */
export type OrderData = {

  /** Unique identifier assigned to the order. */
  id: number;

  /** Identifier of the user who placed the order. */
  userId: number;

  /** Current status label for the order. */
  status: string;

  /** Sum of the order item prices before delivery fees. */
  subtotal: number;

  /** Delivery charge associated with the order. */
  deliveryFee: number;

  /** Final order amount including delivery fees. */
  total: number;

  /** Delivery street address captured for the order. */
  deliveryAddress: string;

  /** Delivery city captured for the order. */
  deliveryCity: string;

  /** Delivery postal code captured for the order. */
  deliveryPostalCode: string;

  /** Order creation timestamp in ISO 8601 format. */
  createdAt: string;
};

/** Describes a new order before its identifier is assigned. */
export type NewOrderData = Omit<OrderData, 'id'>;

/** Represents an order row from the orders collection. */
export class Order {

  /** Stores the order's generated identifier, if assigned. */
  private _id: number | undefined;

  /** Stores the identifier of the user who placed the order. */
  private _userId: number;

  /** Stores the order's current status label. */
  private _status: string;

  /** Stores the order item subtotal. */
  private _subtotal: number;

  /** Stores the order's delivery charge. */
  private _deliveryFee: number;

  /** Stores the final order amount. */
  private _total: number;

  /** Stores the delivery street address captured for the order. */
  private _deliveryAddress: string;

  /** Stores the delivery city captured for the order. */
  private _deliveryCity: string;

  /** Stores the delivery postal code captured for the order. */
  private _deliveryPostalCode: string;

  /** Stores the order creation timestamp. */
  private _createdAt: string;

  /** Creates an order model from a complete record. */
  constructor(data: OrderData);

  /** Creates an order model before an identifier is assigned. */
  constructor(data: NewOrderData);

  /** Copies order columns into this model. */
  constructor(data: OrderData | NewOrderData) {
    this._id = 'id' in data ? data.id : undefined;
    this._userId = data.userId;
    this._status = data.status;
    this._subtotal = data.subtotal;
    this._deliveryFee = data.deliveryFee;
    this._total = data.total;
    this._deliveryAddress = data.deliveryAddress;
    this._deliveryCity = data.deliveryCity;
    this._deliveryPostalCode = data.deliveryPostalCode;
    this._createdAt = data.createdAt;
  }

  /** Reads the order's identifier. */
  get id(): number | undefined {
    return this._id;
  }

  /** Updates the order's identifier. */
  set id(value: number | undefined) {
    this._id = value;
  }

  /** Reads the identifier of the user who placed the order. */
  get userId(): number {
    return this._userId;
  }

  /** Updates the identifier of the user who placed the order. */
  set userId(value: number) {
    this._userId = value;
  }

  /** Reads the order's current status label. */
  get status(): string {
    return this._status;
  }

  /** Updates the order's current status label. */
  set status(value: string) {
    this._status = value;
  }

  /** Reads the order item subtotal. */
  get subtotal(): number {
    return this._subtotal;
  }

  /** Updates the order item subtotal. */
  set subtotal(value: number) {
    this._subtotal = value;
  }

  /** Reads the order's delivery charge. */
  get deliveryFee(): number {
    return this._deliveryFee;
  }

  /** Updates the order's delivery charge. */
  set deliveryFee(value: number) {
    this._deliveryFee = value;
  }

  /** Reads the final order amount. */
  get total(): number {
    return this._total;
  }

  /** Updates the final order amount. */
  set total(value: number) {
    this._total = value;
  }

  /** Reads the delivery street address captured for the order. */
  get deliveryAddress(): string {
    return this._deliveryAddress;
  }

  /** Updates the delivery street address captured for the order. */
  set deliveryAddress(value: string) {
    this._deliveryAddress = value;
  }

  /** Reads the delivery city captured for the order. */
  get deliveryCity(): string {
    return this._deliveryCity;
  }

  /** Updates the delivery city captured for the order. */
  set deliveryCity(value: string) {
    this._deliveryCity = value;
  }

  /** Reads the delivery postal code captured for the order. */
  get deliveryPostalCode(): string {
    return this._deliveryPostalCode;
  }

  /** Updates the delivery postal code captured for the order. */
  set deliveryPostalCode(value: string) {
    this._deliveryPostalCode = value;
  }

  /** Reads the order creation timestamp. */
  get createdAt(): string {
    return this._createdAt;
  }

  /** Updates the order creation timestamp. */
  set createdAt(value: string) {
    this._createdAt = value;
  }
}
