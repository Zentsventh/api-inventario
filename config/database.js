const mysql = require('mysql2/promise');
const rawHost = (process.env.DB_HOST || process.env.MYSQLHOST || '127.0.0.1').trim();
module.exports = mysql.createPool({
  host: rawHost === 'localhost' ? '127.0.0.1' : rawHost,
  port: Number(process.env.DB_PORT || process.env.MYSQLPORT || 3306),
  user: process.env.DB_USER || process.env.MYSQLUSER || 'root',
  password: process.env.DB_PASSWORD ?? process.env.MYSQLPASSWORD ?? '',
  database: process.env.DB_NAME || process.env.MYSQLDATABASE || 'bd_inventario',
  waitForConnections: true,
  connectionLimit: 10,
  decimalNumbers: true
});
