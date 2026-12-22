/** Describes all stored columns for a user record. */
export type UserData = {

  /** Unique identifier assigned to the user. */
  id: number;

  /** User's display name. */
  name: string;

  /** User's login email address. */
  email: string;

  /** Stored password hash. */
  passwordHash: string;

  /** User's contact phone number. */
  phone: string;

  /** User's street address. */
  address: string;

  /** User's city. */
  city: string;

  /** User's postal code. */
  postalCode: string;
};

/** Describes a new user before its identifier is assigned. */
export type NewUserData = Omit<UserData, 'id'>;

/** Represents a user row from the users collection. */
export class User {

  /** Stores the user's generated identifier, if assigned. */
  private _id: number | undefined;

  /** Stores the user's display name. */
  private _name: string;

  /** Stores the user's login email address. */
  private _email: string;

  /** Stores the user's password hash. */
  private _passwordHash: string;

  /** Stores the user's contact phone number. */
  private _phone: string;

  /** Stores the user's street address. */
  private _address: string;

  /** Stores the user's city. */
  private _city: string;

  /** Stores the user's postal code. */
  private _postalCode: string;

  /** Creates a user model from a complete record. */
  constructor(data: UserData);

  /** Creates a user model before an identifier is assigned. */
  constructor(data: NewUserData);

  /** Copies user columns into this model. */
  constructor(data: UserData | NewUserData) {
    this._id = 'id' in data ? data.id : undefined;
    this._name = data.name;
    this._email = data.email;
    this._passwordHash = data.passwordHash;
    this._phone = data.phone;
    this._address = data.address;
    this._city = data.city;
    this._postalCode = data.postalCode;
  }

  /** Reads the user's identifier. */
  get id(): number | undefined {
    return this._id;
  }

  /** Updates the user's identifier. */
  set id(value: number | undefined) {
    this._id = value;
  }

  /** Reads the user's display name. */
  get name(): string {
    return this._name;
  }

  /** Updates the user's display name. */
  set name(value: string) {
    this._name = value;
  }

  /** Reads the user's login email address. */
  get email(): string {
    return this._email;
  }

  /** Updates the user's login email address. */
  set email(value: string) {
    this._email = value;
  }

  /** Reads the stored password hash. */
  get passwordHash(): string {
    return this._passwordHash;
  }

  /** Updates the stored password hash. */
  set passwordHash(value: string) {
    this._passwordHash = value;
  }

  /** Reads the user's contact phone number. */
  get phone(): string {
    return this._phone;
  }

  /** Updates the user's contact phone number. */
  set phone(value: string) {
    this._phone = value;
  }

  /** Reads the user's street address. */
  get address(): string {
    return this._address;
  }

  /** Updates the user's street address. */
  set address(value: string) {
    this._address = value;
  }

  /** Reads the user's city. */
  get city(): string {
    return this._city;
  }

  /** Updates the user's city. */
  set city(value: string) {
    this._city = value;
  }

  /** Reads the user's postal code. */
  get postalCode(): string {
    return this._postalCode;
  }

  /** Updates the user's postal code. */
  set postalCode(value: string) {
    this._postalCode = value;
  }
}
