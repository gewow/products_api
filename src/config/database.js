
//AI generated
// Database connection configuration using mysql2 and environment variables
//The code here is responsible for all communications between the API and the database
//The connection with the sql file i made

const mysql = require('mysql2/promise');
require('dotenv').config();

//These are all the sql properties that I created in .env
const dbConfig = {
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  port: process.env.DB_PORT
};

module.exports = dbConfig;