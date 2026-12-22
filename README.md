# FoodDeliverySystem

This project was developed as part of a Full-stack Java Developer training program under Revature. In groups of 3-4, we developed the front- and back-end of a mock food delivery service in which users can browse, search, and filter restaurants and dishes, view details, add dishes to a cart, and check out after logging in. Use of an AI assistant was mandatory, and we kept track of all code-generating prompts and their relevant context inside an AI_USAGE.md file.

## Section A: Angular SPA Front-end

We began with the front-end--creating an Angular SPA that would consume an API we'd later create.

### Technologies Used

- Angular
- TypeScript
- Fetch API
- json-server (mock REST API)
- Git & GitHub
- AI coding assistant (GitHub Copilot, ChatGPT, Claude, etc.)

### Required Pages

- Home: welcome page with links to restaurants
- Restaurants: list with search and filter (cuisine, rating)
- Restaurant Menu: dishes of one restaurant, filter by category, price, or vegetarian/non-vegetarian
- Dish Details: details of one dish with an "Add to Cart" button
- Login: simple login form
- Cart & Checkout: view and submit cart items
- Not Found: shown for unknown URLs

## Section B(ack-end): Spring Boot REST API

The back-end was developed using Java Spring Boot connected to a MySQL database. It serves and processes user (including authentication), restaurant, dish, and order data.

### Technologies Used

- Java 17+
- Spring Boot 3.x
- Sprint Web
- Spring Data JPA
- Spring Security \w JWT
- H2 (test database)
- MySQL (production database)
- JUnit 5 & MockMvc

### REST API Endpoints

#### /api/auth

| Method | Endpoint        | Front-end Usage                            | Access |
| ------ | --------------- | ------------------------------------------ | ------ |
| POST   | /api/auth/login | Login form--returns a JWT and user details | PUBLIC |
| GET    | /api/auth/me    | Restore the logged-in user (AuthContext)   | USER   |
#### /api/restaurants

| Method | Endpoint                     | Front-end Usage                                              | Access |
| ------ | ---------------------------- | ------------------------------------------------------------ | ------ |
| GET    | /api/restaurants             | Restaurants page--search (q) and filter (cuisine, minRating) | PUBLIC |
| GET    | /api/restaurants/{id}        | Restaurant Menu page--restaurant info                        | PUBLIC |
| GET    | /api/restaurants/{id}/dishes | Restaurant Menu page--list of dishes                         | PUBLIC |

#### /api/dishes

| Method | Endpoint         | Front-end Usage                                                   | Access |
| ------ | ---------------- | ----------------------------------------------------------------- | ------ |
| GET    | /api/dishes      | Dish search and filter (category, minPrice, maxPrice, vegetarian) | PUBLIC |
| GET    | /api/dishes/{id} | Dish Details page                                                 | PUBLIC |

#### /api/cart

| Method | Endpoint             | Front-end Usage                       | Access |
| ------ | -------------------- | ------------------------------------- | ------ |
| GET    | /api/cart            | Cart page--items and total            | USER   |
| POST   | /api/cart/items      | Add to Cart button (dishId, quantity) | USER   |
| PUT    | /api/cart/items/{id} | Change quantity in cart               | USER   |
| DELETE | /api/cart/items/{id} | Remove item from cart                 | USER   |

#### /api/orders

| Method | Endpoint    | Front-end Usage                      | Access |
| ------ | ----------- | ------------------------------------ | ------ |
| POST   | /api/orders | Checkout form--place order from cart | USER   |

### Security

- Endpoints with "USER" access require a valid JWT (JSON web token) to authenticate the request--the front-end sends the token in the "Authorization: Bearer \<token>" header
- Passwords are stored as BCrypt hashes
- Returns 401 on missing or invalid token
- Allows CORS (cross-origin resource sharing) with the front-end
