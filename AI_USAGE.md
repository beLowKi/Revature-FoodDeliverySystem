# AI USAGE

## Front-end

### Mock REST API

#### Prompt Used

I need to create a JSON file to use with json-server. This will support the development of the front-end of a project detailed in ./CognizantTraining/Project2. It is a food delivery app with the entities user, restaurant, dish, and order. There will likely also be join tables for each user's cart and order items. Follow these instructions:

1) Read the project specification as well as the original instructive document at ./TrainingRepo/Project2

2) Analyze the entities required to create a JSON file for use with json-server
    - They must support all API endpoints
    - They must be easily migrateable to a real back-end implementation

3) Output the JSON that could go into a db.json file

### Home and Restaurant Navigation

#### Prompt Used

Build the food delivery frontend welcome page and restaurant browsing flow. Use the existing Angular standalone-component and lazy-route patterns. Make `/` the welcome page and provide clear navigation to `/restaurants`. Load active restaurant records from the existing JSON Server `restaurants` endpoint through the shared API service; use the restaurant model and existing `assets/db.json` data shape. Include loading, empty, and API-error states, plus client-side text and cuisine filtering. Keep the layout responsive and accessible, and do not modify authentication or unrelated backend behavior. Add or update focused tests for the API request and verify the Angular build.

### Data Models

#### Prompts Used

Generate models for every entity within the json-server file found at ./frontend/assets/db.json--including cart_items and order_items. Do the following:

1) Create a class with private properties for all table columns
    - Implement getters & setters for each property
2) Create an all-property constructor as well a constructor that doesn't include any auto-generated columns such as id.
3) Keep these classes purely structural; do not include any business logic such as input checking that ids are positive or that strings aren't empty

Output these models to separate files inside of ./frontend/src/app/models. Do not edit any other files.

---

Add comments above every class, type, and property briefly describing them and their purpose.

---

If there's a commented line between 2 properties, make sure there's a newline before it for increased readability

### Login Page

#### Prompts Used

You are working on the frontend of a food delivery system. Its specifications are listed in the README file. Implement the login/signup page as described in said document. It must meet these requirements:

1) Accept username and password text as input
    i) Empty strings are invalid
2) There should be a "Create Account" button that switches to a signup page; i.e., changing the title and functionality of the page while keeping the same layout.
3) On submitting the form, ApiService must call a new method named "login" which makes a valid request to "/auth/login" and returns the JWT response. This token must be added to the "Authorization: Bearer <token>" header and persist in the browser.

The actual endpoint does not exist yet, and json-server won't work with it. For now, just implement it assuming the endpoint detailed in the README will be implemented later.

Do not edit any other files. If you identify any issues or potential improvements, describe them and ask for permission before continuing.

--- 

Add documenting comments briefly explaining methods, properties that aren't self-explanatory, and other core processes. Make sure if there's a comment between 2 names--e.g., 2 properties--you put a newline before it.

---

This page needs to redirect to the home page (route "/") after successfully logging in. Additionally, each page needs to be able to check whether the user is logged in based on the JWT in the Authorization header. Create a separate AuthService which handles the setting, reading, and clearing of this header. Keep in mind that validating the token is the responsibility of the backend.

---

Implement the use of endpoint "/api/auth/me" to persist non-sensitive user information in local storage when the app first loads. If this call fails, then the auth token should be cleared and it should redirect to login page. There are no plans for JWT to expire, so this check only needs to occur once. However, the user's session should only persist after leaving the app if a "Remember Me" flag is checked on login.

---

The form hangs indefinitely because the endpoint doesn't exist yet, add a reasonable timeout to gracefully interupt login/signup and show a relevant error message.

---

Migrate UI state variables to async using signals.

---

Change the 404 error message to be more user-friendly. Do not use language like "endpoint" and "404".

---

Implement the "session initialization complete" signal without making any changes outside of AuthService.

## Back-end
