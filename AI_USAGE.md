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

## Back-end
