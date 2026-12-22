/** Describes all stored columns for a restaurant record. */
export type RestaurantData = {

  /** Unique identifier assigned to the restaurant. */
  id: number;

  /** Restaurant's display name. */
  name: string;

  /** Short description of the restaurant. */
  description: string;

  /** Restaurant's cuisine category. */
  cuisine: string;

  /** Restaurant's customer rating. */
  rating: number;

  /** Estimated delivery time in minutes. */
  deliveryTimeMinutes: number;

  /** Restaurant's delivery charge. */
  deliveryFee: number;

  /** Restaurant's location address. */
  address: string;

  /** Path or URL for the restaurant image. */
  imageUrl: string;

  /** Indicates whether the restaurant is available. */
  active: boolean;
};

/** Describes a new restaurant before its identifier is assigned. */
export type NewRestaurantData = Omit<RestaurantData, 'id'>;

/** Represents a restaurant row from the restaurants collection. */
export class Restaurant {

  /** Stores the restaurant's generated identifier, if assigned. */
  private _id: number | undefined;

  /** Stores the restaurant's display name. */
  private _name: string;

  /** Stores the restaurant's description. */
  private _description: string;

  /** Stores the restaurant's cuisine category. */
  private _cuisine: string;

  /** Stores the restaurant's customer rating. */
  private _rating: number;

  /** Stores the estimated delivery time in minutes. */
  private _deliveryTimeMinutes: number;

  /** Stores the restaurant's delivery charge. */
  private _deliveryFee: number;

  /** Stores the restaurant's location address. */
  private _address: string;

  /** Stores the restaurant image path or URL. */
  private _imageUrl: string;

  /** Stores whether the restaurant is available. */
  private _active: boolean;

  /** Creates a restaurant model from a complete record. */
  constructor(data: RestaurantData);

  /** Creates a restaurant model before an identifier is assigned. */
  constructor(data: NewRestaurantData);

  /** Copies restaurant columns into this model. */
  constructor(data: RestaurantData | NewRestaurantData) {
    this._id = 'id' in data ? data.id : undefined;
    this._name = data.name;
    this._description = data.description;
    this._cuisine = data.cuisine;
    this._rating = data.rating;
    this._deliveryTimeMinutes = data.deliveryTimeMinutes;
    this._deliveryFee = data.deliveryFee;
    this._address = data.address;
    this._imageUrl = data.imageUrl;
    this._active = data.active;
  }

  /** Reads the restaurant's identifier. */
  get id(): number | undefined {
    return this._id;
  }

  /** Updates the restaurant's identifier. */
  set id(value: number | undefined) {
    this._id = value;
  }

  /** Reads the restaurant's display name. */
  get name(): string {
    return this._name;
  }

  /** Updates the restaurant's display name. */
  set name(value: string) {
    this._name = value;
  }

  /** Reads the restaurant's description. */
  get description(): string {
    return this._description;
  }

  /** Updates the restaurant's description. */
  set description(value: string) {
    this._description = value;
  }

  /** Reads the restaurant's cuisine category. */
  get cuisine(): string {
    return this._cuisine;
  }

  /** Updates the restaurant's cuisine category. */
  set cuisine(value: string) {
    this._cuisine = value;
  }

  /** Reads the restaurant's customer rating. */
  get rating(): number {
    return this._rating;
  }

  /** Updates the restaurant's customer rating. */
  set rating(value: number) {
    this._rating = value;
  }

  /** Reads the estimated delivery time in minutes. */
  get deliveryTimeMinutes(): number {
    return this._deliveryTimeMinutes;
  }

  /** Updates the estimated delivery time in minutes. */
  set deliveryTimeMinutes(value: number) {
    this._deliveryTimeMinutes = value;
  }

  /** Reads the restaurant's delivery charge. */
  get deliveryFee(): number {
    return this._deliveryFee;
  }

  /** Updates the restaurant's delivery charge. */
  set deliveryFee(value: number) {
    this._deliveryFee = value;
  }

  /** Reads the restaurant's location address. */
  get address(): string {
    return this._address;
  }

  /** Updates the restaurant's location address. */
  set address(value: string) {
    this._address = value;
  }

  /** Reads the restaurant image path or URL. */
  get imageUrl(): string {
    return this._imageUrl;
  }

  /** Updates the restaurant image path or URL. */
  set imageUrl(value: string) {
    this._imageUrl = value;
  }

  /** Reads whether the restaurant is available. */
  get active(): boolean {
    return this._active;
  }

  /** Updates whether the restaurant is available. */
  set active(value: boolean) {
    this._active = value;
  }
}
