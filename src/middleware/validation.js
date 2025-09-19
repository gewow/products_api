
// Input validation middleware for product data
// Validates required fields and data types for POST and PUT requests

const validateProduct = (req, res, next) => {
  const { name, price, description, category, stock_quantity } = req.body;
  const errors = [];

  // AI GENERATED
  // Check required fields for POST requests
  if (req.method === 'POST') {
    if (!name || typeof name !== 'string' || name.trim().length === 0) {
      errors.push('Name is required and must be a non-empty string');
    }
    if (!price || typeof price !== 'number' || price <= 0) {
      errors.push('Price is required and must be a positive number');
    }
  }

  // Validate fields if provided (for both POST and PUT)
  if (name !== undefined && (typeof name !== 'string' || name.trim().length === 0)) {
    errors.push('Name must be a non-empty string');
  }
  if (price !== undefined && (typeof price !== 'number' || price <= 0)) {
    errors.push('Price must be a positive number');
  }
  if (description !== undefined && typeof description !== 'string') {
    errors.push('Description must be a string');
  }
  if (category !== undefined && typeof category !== 'string') {
    errors.push('Category must be a string');
  }
  if (stock_quantity !== undefined && (!Number.isInteger(stock_quantity) || stock_quantity < 0)) {
    errors.push('Stock quantity must be a non-negative integer');
  }

  if (errors.length > 0) {
    return res.status(400).json({ 
      message: 'Validation failed', 
      errors: errors 
    });
  }

  next();
};

module.exports = { validateProduct };