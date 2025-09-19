// Express application configuration with middleware
//express is responsible for handling requests and sending a response
const express = require('express');

//cors allows other websites to access the API
const cors = require('cors');
require('dotenv').config();

const app = express();

// Middleware
//translates from JSON format 
app.use(cors());
app.use(express.json());

// Routes will be added here

module.exports = app;

// Routes
const productRoutes = require('./routes/products');
app.use('/products', productRoutes);