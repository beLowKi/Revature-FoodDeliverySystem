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

### Restaurant Browsing, Search, and Filters

#### Prompt Used

Implement the frontend restaurant browsing experience using the existing Angular pages, `ApiService`, `RestaurantData` model, and JSON Server data. Display active restaurants with text search across restaurant name, cuisine, and description; provide cuisine selection and a minimum-rating filter. Combine all active filters, show useful loading, error, and no-results states, and let users clear their filters. Keep the UI responsive and accessible, add focused tests for the filter behavior, and verify the build. Frontend scope only: do not implement or change backend endpoints. Keep the current JSON Server `/restaurants` request compatible with the running mock API; the separate backend requirement for `GET /api/restaurants` is out of scope.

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

---

The register variant of the signup form must intake all properties in the schema specified in assets/db.json except for id (which can be assumed to be a database-generated value). Do the following:

1) Refactor the code to have 2 separate pages for logging in and registering
2) Login page only needs to intake email (rename username) and password, and its ApiService call remains the same
3) Register page must intake all properties in the schema specified in assets/db.json except for id (which can be assumed to be a database-generated value).
    - Use 2-way data binding on a userModel: NewUserData to collect input
    - On submit, pass the full new user data to ApiService (rename "signup" to "register" and update its arguments)

Do not edit any files other than the ones inside pages/login, api.routes.ts (for configuring /register), and to create pages/register. The login and register page will have identical UI except for the inputs present.

### Adding Input Validation to Login and Register Pages

#### Prompt-Generating Prompt

You are writing a prompt to instruct an agent to implement input validation on this project's login and register forms. This includes standard checks such as requiring a register to include non-empty (after trimming whitespace) values for all inputs, passwords must include a special character and a number, email must be the expected email format, etc. Each invalid input must result in the following:

1) Form submission is prevented; i.e., an invalid login form never calls ApiService.login
2) The fact that the input is invalid is conveyed to users visually
    - Apply the bootstrap class "is-invalid" to form controls
    - Use "small.text-danger" tags which state that the input is invalid
    - Users should be able to view the requirements of the input by hovering an invalid form control; e.g., if their password is too short, then the input is invalid. Hover the password input will then show that a password must have a particular length, certain number of special characters, etc.

Create a prompt that would convey all of these instructions to an AI agent without leaving room for error or misinterpretation. No files outside of src/app/pages/login and src/app/pages/register should be changed.

#### Code-Generation Prompt

Implement client-side input validation for the existing Angular login and registration forms.
Scope: You may modify files only under frontend/src/app/pages/login/ and frontend/src/app/pages/register/. Do not modify services, models, shared components, global styles, configuration, or any other files. Add or update tests only within those two directories.
Login validation:
1. Email is invalid if it is empty after trimming whitespace or is not a valid email address.
2. Password is invalid if it is empty after trimming whitespace.
3. Do not apply registration password-complexity rules to login; existing accounts may use passwords that do not meet those rules.
4. Pass the trimmed email and the original password to ApiService.login. Use trimming only to check whether the password is empty; do not change the password.
Registration validation:
1. All current fields are required: name, email, password, phone, address, city, and postalCode. A field is invalid if empty after trimming whitespace.
2. Email must be a valid email address.
3. Password must be at least 8 characters long, contain at least one digit from 0 to 9, and contain at least one visible non-alphanumeric symbol. Whitespace does not count as a symbol.
4. Do not add format rules for phone, address, city, or postal code. Validate those fields as non-empty after trimming only.
5. Do not silently rewrite the user’s password. Preserve existing behavior for other submitted values unless a change is required for validation.
Required behavior:
1. Invalid submission must never call ApiService.login or ApiService.register. Enforce this in the submit handlers; disabling the submit button alone is not sufficient. Revalidate on every submission.
2. Apply Bootstrap’s is-invalid class to every invalid form control.
3. For each invalid control, display an adjacent small element with the text-danger class. Its message must clearly state the specific validation failure.
4. Users must be able to hover an invalid control and see its applicable requirements. Add a meaningful title tooltip to each control, and ensure it explains the failed requirement when the control is invalid. The tooltip must not be the only indication of an error.
5. Show errors after a submission attempt and keep them accurate as values change. Do not show all fields as invalid on the untouched initial form.
6. Keep existing request success and error messages, loading behavior, navigation, accessibility, and layout working. Preserve novalidate if needed so browser validation does not prevent custom messages from appearing. Associate inline messages with controls using accessibility attributes such as aria-invalid and aria-describedby.
Verification:
1. Add or update tests in the allowed directories to verify that invalid login and registration submissions do not call their API methods.
2. Cover registration required-field, email, and password rules. Verify invalid controls receive is-invalid and their messages use small.text-danger.
3. Verify valid submissions still use the existing API flows.
4. Run relevant tests and report the results.
5. Confirm that no files outside the two allowed page directories were changed.

## Back-end
