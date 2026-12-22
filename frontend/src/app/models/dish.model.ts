/** Describes all stored columns for a dish record. */
export type DishData = {

  /** Unique identifier assigned to the dish. */
  id: number;

  /** Identifier of the restaurant offering the dish. */
  restaurantId: number;

  /** Dish's display name. */
  name: string;

  /** Description of the dish. */
  description: string;

  /** Dish's menu category. */
  category: string;

  /** Dish's listed price. */
  price: number;

  /** Indicates whether the dish is vegetarian. */
  vegetarian: boolean;

  /** Path or URL for the dish image. */
  imageUrl: string;

  /** Indicates whether the dish is currently available. */
  available: boolean;
};

/** Describes a new dish before its identifier is assigned. */
export type NewDishData = Omit<DishData, 'id'>;

/** Represents a dish row from the dishes collection. */
export class Dish {

  /** Stores the dish's generated identifier, if assigned. */
  private _id: number | undefined;

  /** Stores the identifier of the restaurant offering this dish. */
  private _restaurantId: number;

  /** Stores the dish's display name. */
  private _name: string;

  /** Stores the dish's description. */
  private _description: string;

  /** Stores the dish's menu category. */
  private _category: string;

  /** Stores the dish's listed price. */
  private _price: number;

  /** Stores whether the dish is vegetarian. */
  private _vegetarian: boolean;

  /** Stores the dish image path or URL. */
  private _imageUrl: string;

  /** Stores whether the dish is currently available. */
  private _available: boolean;

  /** Creates a dish model from a complete record. */
  constructor(data: DishData);

  /** Creates a dish model before an identifier is assigned. */
  constructor(data: NewDishData);

  /** Copies dish columns into this model. */
  constructor(data: DishData | NewDishData) {
    this._id = 'id' in data ? data.id : undefined;
    this._restaurantId = data.restaurantId;
    this._name = data.name;
    this._description = data.description;
    this._category = data.category;
    this._price = data.price;
    this._vegetarian = data.vegetarian;
    this._imageUrl = data.imageUrl;
    this._available = data.available;
  }

  /** Reads the dish's identifier. */
  get id(): number | undefined {
    return this._id;
  }

  /** Updates the dish's identifier. */
  set id(value: number | undefined) {
    this._id = value;
  }

  /** Reads the identifier of the restaurant offering this dish. */
  get restaurantId(): number {
    return this._restaurantId;
  }

  /** Updates the identifier of the restaurant offering this dish. */
  set restaurantId(value: number) {
    this._restaurantId = value;
  }

  /** Reads the dish's display name. */
  get name(): string {
    return this._name;
  }

  /** Updates the dish's display name. */
  set name(value: string) {
    this._name = value;
  }

  /** Reads the dish's description. */
  get description(): string {
    return this._description;
  }

  /** Updates the dish's description. */
  set description(value: string) {
    this._description = value;
  }

  /** Reads the dish's menu category. */
  get category(): string {
    return this._category;
  }

  /** Updates the dish's menu category. */
  set category(value: string) {
    this._category = value;
  }

  /** Reads the dish's listed price. */
  get price(): number {
    return this._price;
  }

  /** Updates the dish's listed price. */
  set price(value: number) {
    this._price = value;
  }

  /** Reads whether the dish is vegetarian. */
  get vegetarian(): boolean {
    return this._vegetarian;
  }

  /** Updates whether the dish is vegetarian. */
  set vegetarian(value: boolean) {
    this._vegetarian = value;
  }

  /** Reads the dish image path or URL. */
  get imageUrl(): string {
    return this._imageUrl;
  }

  /** Updates the dish image path or URL. */
  set imageUrl(value: string) {
    this._imageUrl = value;
  }

  /** Reads whether the dish is currently available. */
  get available(): boolean {
    return this._available;
  }

  /** Updates whether the dish is currently available. */
  set available(value: boolean) {
    this._available = value;
  }
}
