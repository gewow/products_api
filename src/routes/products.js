// Product routes defining API endpoints
// Maps HTTP methods and paths to controller functions
const express = require('express');
const router = express.Router();
const productController = require('../controllers/productController');
const { validateProduct } = require('../middleware/validation');

// POST /products - Create a new product
router.post('/', validateProduct, productController.createProduct);

// GET /products - Get all products
router.get('/', productController.getAllProducts);

// GET /products/:id - Get single product by ID
router.get('/:id', productController.getProductById);

// PUT /products/:id - Update product by ID
router.put('/:id', validateProduct, productController.updateProduct);

// DELETE /products/:id - Delete product by ID
router.delete('/:id', productController.deleteProduct);

module.exports = router;