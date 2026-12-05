require('dotenv').config();
const pool = require('../config/database');

async function initializeDatabase() {
  try {
    await pool.query(`
      CREATE TABLE IF NOT EXISTS producto (
        id INT AUTO_INCREMENT PRIMARY KEY,
        nombre VARCHAR(100) NOT NULL,
        estado VARCHAR(20) NOT NULL DEFAULT 'ACTIVO',
        precio_compra DECIMAL(10,2) NOT NULL,
        precio_venta DECIMAL(10,2) NOT NULL,
        stock_actual INT NOT NULL DEFAULT 0,
        stock_minimo INT NOT NULL DEFAULT 0,
        unidad_medida VARCHAR(30) NOT NULL
      )
    `);

    const [rows] = await pool.query('SELECT COUNT(*) AS total FROM producto');
    if (Number(rows[0].total) === 0) {
      await pool.query(`
        INSERT INTO producto
          (nombre, estado, precio_compra, precio_venta, stock_actual, stock_minimo, unidad_medida)
        VALUES
          ('Cafe organico', 'ACTIVO', 18.50, 26.00, 24, 8, 'Bolsa'),
          ('Miel de abeja', 'ACTIVO', 14.00, 21.50, 5, 6, 'Frasco'),
          ('Quinua blanca', 'ACTIVO', 7.50, 12.00, 32, 10, 'Kilogramo'),
          ('Granola artesanal', 'ACTIVO', 9.00, 15.00, 3, 5, 'Bolsa'),
          ('Aceite de oliva', 'ACTIVO', 23.00, 34.00, 12, 4, 'Botella'),
          ('Te de hierbas', 'INACTIVO', 5.00, 9.00, 0, 3, 'Caja')
      `);
    }
    console.log('Base de datos lista.');
  } finally {
    await pool.end();
  }
}

initializeDatabase().catch((error) => {
  console.error('No se pudo inicializar MySQL:', error.message);
  process.exitCode = 1;
});
