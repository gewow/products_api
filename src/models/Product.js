//Structure is AI Generated

//Example:
// const [rows] = await connection.execute('SELECT * FROM <TABLE_NAME> WHERE <PRIMARY_KEY> = ?', [id]);
//       if (rows[0]) {
//         return {
//           id: rows[0].<PRIMARY_KEY>,
//           <FIELD_1>: rows[0].<COLUMN_1>,
//           <FIELD_2>: rows[0].<COLUMN_2>,
//           <FIELD_3>: rows[0].<COLUMN_3>,
//           <FIELD_4>: rows[0].<COLUMN_4>,
//           <FIELD_5>: rows[0].<COLUMN_5>
//         };
//       }
//       return null;
//     } finally {
//       await connection.end();
//     }

// Product model updated to match existing database column names
// Contains methods to interact with the products table in MySQL
const mysql = require('mysql2/promise');
const dbConfig = require('../config/database.js');

class Product {
  // Create a new record
  static async create(productData) {
    const connection = await mysql.createConnection(dbConfig);
    try {
      const { name, price, description, category, stock_quantity} = productData;
      const [result] = await connection.execute(
        'INSERT INTO Products (product_name, product_price, product_description, product_category, product_stock_quantity) VALUES (?, ?, ?, ?, ?)',
        [name, price, description || null, category || null, stock_quantity || 0]
      );
      
      // Get the created record
      const [rows] = await connection.execute('SELECT * FROM Products WHERE product_id = ?', [result.insertId]);
      return {
        id: rows[0].product_id,
        name: rows[0].product_name,
        price: rows[0].product_price,
        description: rows[0].product_description,
        category: rows[0].product_category,
        stock_quantity: rows[0].product_stock_quantity
      };
    } finally {
      await connection.end();
    }
  }

  // Get all records
  static async findAll() {
    const connection = await mysql.createConnection(dbConfig);
    try {
      const [rows] = await connection.execute('SELECT * FROM Products ORDER BY product_id ASC');
      return rows.map(row => ({
        id: row.product_id,
        name: row.product_name,
        price: row.product_price,
        description: row.product_description,
        category: row.product_category,
        stock_quantity: row.stock_quantity
      }));
    } finally {
      await connection.end();
    }
  }

  // Get record by ID
  static async findById(id) {
    const connection = await mysql.createConnection(dbConfig);
    try {
      const [rows] = await connection.execute('SELECT * FROM Products WHERE product_id = ?', [id]);
      if (rows[0]) {
        return {
          id: rows[0].product_id,
          name: rows[0].product_name,
          price: rows[0].product_price,
          description: rows[0].product_description,
          category: rows[0].product_category,
          stock_quantity: rows[0].product_stock_quantity
        };
      }
      return null;
    } finally {
      await connection.end();
    }
  }

  // Update record by ID
  static async update(id, productData) {
    const connection = await mysql.createConnection(dbConfig);
    try {
      const { name, price, description, category, stock_quantity } = productData;
      
      // Build dynamic update query
      const fields = [];
      const values = [];
      
      if (name !== undefined) { fields.push('product_name = ?'); values.push(name); }
      if (price !== undefined) { fields.push('product_price = ?'); values.push(price); }
      if (description !== undefined) { fields.push('product_description = ?'); values.push(description); }
      if (category !== undefined) { fields.push('product_category = ?'); values.push(category); }
      if (stock_quantity !== undefined) { fields.push('product_stock_quantity = ?'); values.push(stock_quantity); }
      
      if (fields.length === 0) return null;
      
      values.push(id);
      
      await connection.execute(
        `UPDATE Products SET ${fields.join(', ')} WHERE product_id = ?`,
        values
      );
      
      // Return updated record
      const [rows] = await connection.execute('SELECT * FROM Products WHERE product_id = ?', [id]);
      if (rows[0]) {
        return {
          id: rows[0].product_id,
          name: rows[0].product_name,
          price: rows[0].product_price,
          description: rows[0].product_description,
          category: rows[0].product_category,
          stock_quantity: rows[0].product_stock_quantity
        };
      }
      return null;
    } finally {
      await connection.end();
    }
  }

  // Delete record by ID
  static async delete(id) {
    const connection = await mysql.createConnection(dbConfig);
    try {
      const [result] = await connection.execute('DELETE FROM Products WHERE product_id = ?', [id]);
      return result.affectedRows > 0;
    } finally {
      await connection.end();
    }
  }
}

module.exports = Product;

