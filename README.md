<h1>Products API</h1>

- A RESTful API for managing products developed with Node.js, Express.js, and mySQL

Description

- This Products API is programmed to manage an inventory of products. It manages these products by allowing clients to CREATE, READ (view), UPDATE, DELETE products.

Features

- RESTful API design
- CRUD operations for products
- Input validation and sanitization
- Error handling with appropriate HTTP status codes

- MySQL database integration
- CORS support for cross-origin requests
- Environment-based configuration

Technology Used

- Node.js
- Express.js
- mySQL


Pre-Requisites
- Node.js
- npm
- mySQL


Installation

1. Clone Repository

2. Install Dependencies
    - npm install

3. Setup environment variables (.env)
    - create .env file in your root directory
    - Include the ff in the .env file:
        DB_HOST=localhost
        DB_USER=root
        DB_PASSWORD= (your_mysql_password)
        DB_NAME= products_api 
        DB_PORT=3306

4. Setup database
    - Start mySQL server
    - Connect to MySQL and run the SQL commands from schema.sql:
        mysql -u root -p < schema.sql


5. Start the server
    - npm rundev
    - npm start



API Endpoints
    - Base URL: http://localhost:3000


1. Create a new product

    URL: /products
    Method: POST
    Content-Type: application/json

    Request Body:

        json{
        "name": "Product Name",
        "price": 29.99,
        "description": "Product description",
        "category": "Product category",
        "stock_quantity": 10
        }
    
    Success Response:

        Status: 201 Created
        Body: Created product object with assigned ID

    Error Responses:

        400 Bad Request: Validation errors
        500 Internal Server Error: Server error

2. Get all products

    URL: /products
    Method: GET

    Success Response:
        Status: 200 OK
        Body: Array of product objects

    Error Response:
        500 Internal Server Error: Server error

3. Get a single product

    URL: /products/:id
    Method: GET
    URL Parameters: id (integer) - Product ID

    Success Response:
        Status: 200 OK
        Body: Product object

    Error Responses:
        404 Not Found: Product doesn't exist
        500 Internal Server Error: Server error

4. Update a product

    URL: /products/:id
    Method: PUT
    URL Parameters: id (integer) - Product ID
    Content-Type: application/json

    Request Body: (all fields optional)
        json{
        "name": "Updated Product Name",
        "price": 35.99,
        "description": "Updated description",
        "category": "Updated category",
        "stock_quantity": 15
        }

    Success Response:
        Status: 200 OK
        Body: Updated product object

    Error Responses:
        400 Bad Request: Validation errors
        404 Not Found: Product doesn't exist
        500 Internal Server Error: Server error

5. Delete a product

    URL: /products/:id
    Method: DELETE
    URL Parameters: id (integer) - Product ID

    Success Response:
        Status: 200 OK
        Body:

        json{
        "message": "Product deleted successfully"
        }

    Error Responses:
        404 Not Found: Product doesn't exist
        500 Internal Server Error: Server error


Database Schema

    The application uses a MySQL database with the following table structure:
    sqlCREATE TABLE products (
        product_id INT AUTO_INCREMENT PRIMARY KEY,
        product_name VARCHAR(100) NOT NULL UNIQUE,
        product_price DECIMAL(10, 2) NOT NULL,
        product_description VARCHAR(300),
        product_category VARCHAR(50) NOT NULL,
        product_stock_quantity INT NOT NULL DEFAULT (0)
    );

Project Structure

    products-api/
    ├── src/
    │   ├── config/
    │   │   └── database.js          # Database configuration
    │   ├── controllers/
    │   │   └── productController.js # Request handlers
    │   ├── middleware/
    │   │   └── validation.js        # Input validation
    │   ├── models/
    │   │   └── Product.js          # Data access layer
    │   ├── routes/
    │   │   └── products.js         # API routes
    │   └── app.js                  # Express app setup
    ├── .env                        # Environment variables
    ├── .gitignore                  # Git ignore rules
    ├── package.json               # Dependencies and scripts
    ├── schema.sql                 # Database schema
    ├── server.js                  # Application entry point
    └── README.md                  # Documentation

Input Validation
    - The API includes comprehensive input validation:

    Name: Required for POST requests, must be a non-empty string
    Price: Required for POST requests, must be a positive number
    Description: Optional, must be a string if provided
    Category: Optional, must be a string if provided
    Stock Quantity: Optional, must be a non-negative integer if provided


Error Handling
    - The API returns appropriate HTTP status codes and JSON error messages:

    200 OK: Successful GET, PUT, DELETE operations
    201 Created: Successful POST operation
    400 Bad Request: Validation errors or malformed requests
    404 Not Found: Resource not found
    500 Internal Server Error: Server-side errors

Environment Variables

    - setup the ff. in your .env file:

    DB_HOST: MySQL host (default: localhost)  
    DB_USER: MySQL username (default: root)  
    DB_PASSWORD: MySQL password (required)  
    DB_NAME: Database name (default: products_api)  
    DB_PORT: MySQL port (default: 3306)  
    PORT: Server port (default: 3000)  



Testing
    - Postman was used for the testing of the API
    - sent to (localhost:3000/products)
    - following is placed  in Body (raw code (JSON))

    For Creating:

        POST:
            {
                "name": "Test Product2",
                "price": 29.99,
                "description": "A test product",
                "category": "Electronics",
                "stock_quantity": 10
            }

    For Reading:
        
        GET: localhost:3000/products<id number given>

    For Updating:

        PUT:
            {
                "price" : 39.99,
                "stock_quantity" : 1
            }

    For Deleting:

        DELETE: localhost:3000/products<id number given>




License
    - This project is created as part of the La Salle Computer Society Backend Development Challenge.

Author: Melangelo P. Guanzon

Email: melangelo_guanzon@dlsu.edu.ph

Date: September 2025