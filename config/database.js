const mysql = require('mysql2/promise');
const rawHost = (process.env.DB_HOST || '127.0.0.1').trim();
module.exports = mysql.createPool({
  host: rawHost === 'localhost' ? '127.0.0.1' : rawHost,
  port: Number(process.env.DB_PORT || 3306),
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD ?? '',
  database: process.env.DB_NAME || 'bd_inventario',
  waitForConnections: true,
  connectionLimit: 10,
  decimalNumbers: true
});
