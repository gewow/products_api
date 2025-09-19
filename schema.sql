CREATE DATABASE IF NOT EXISTS products_api;

USE products_api;

CREATE TABLE Products(
product_id INT AUTO_INCREMENT PRIMARY KEY,
product_name VARCHAR(100) NOT NULL UNIQUE,
product_price DECIMAL(10, 2) NOT NULL,
product_description VARCHAR (300),
product_category VARCHAR (50) NOT NULL,
product_stock_quantity INT NOT NULL DEFAULT (0)
);