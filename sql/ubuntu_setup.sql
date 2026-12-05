-- Script completo para Ubuntu Server (Laboratorio 13 - Actividad 3)
-- Ejecutar con: sudo mysql < sql/ubuntu_setup.sql

CREATE DATABASE IF NOT EXISTS bd_inventario CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

CREATE USER IF NOT EXISTS 'inventario'@'localhost' IDENTIFIED BY 'ClaveSegura2026!';
ALTER USER 'inventario'@'localhost' IDENTIFIED BY 'ClaveSegura2026!';
GRANT ALL PRIVILEGES ON bd_inventario.* TO 'inventario'@'localhost';

CREATE USER IF NOT EXISTS 'inventario'@'127.0.0.1' IDENTIFIED BY 'ClaveSegura2026!';
ALTER USER 'inventario'@'127.0.0.1' IDENTIFIED BY 'ClaveSegura2026!';
GRANT ALL PRIVILEGES ON bd_inventario.* TO 'inventario'@'127.0.0.1';

FLUSH PRIVILEGES;

USE bd_inventario;

CREATE TABLE IF NOT EXISTS producto (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nombre VARCHAR(100) NOT NULL,
  estado VARCHAR(20) NOT NULL DEFAULT 'ACTIVO',
  precio_compra DECIMAL(10,2) NOT NULL,
  precio_venta DECIMAL(10,2) NOT NULL,
  stock_actual INT NOT NULL DEFAULT 0,
  stock_minimo INT NOT NULL DEFAULT 0,
  unidad_medida VARCHAR(30) NOT NULL
);

INSERT INTO producto (nombre, estado, precio_compra, precio_venta, stock_actual, stock_minimo, unidad_medida)
SELECT nombre, estado, precio_compra, precio_venta, stock_actual, stock_minimo, unidad_medida FROM (
  SELECT 'Cafe organico' nombre, 'ACTIVO' estado, 18.50 precio_compra, 26.00 precio_venta, 24 stock_actual, 8 stock_minimo, 'Bolsa' unidad_medida
  UNION ALL SELECT 'Miel de abeja', 'ACTIVO', 14.00, 21.50, 5, 6, 'Frasco'
  UNION ALL SELECT 'Quinua blanca', 'ACTIVO', 7.50, 12.00, 32, 10, 'Kilogramo'
  UNION ALL SELECT 'Granola artesanal', 'ACTIVO', 9.00, 15.00, 3, 5, 'Bolsa'
  UNION ALL SELECT 'Aceite de oliva', 'ACTIVO', 23.00, 34.00, 12, 4, 'Botella'
  UNION ALL SELECT 'Te de hierbas', 'INACTIVO', 5.00, 9.00, 0, 3, 'Caja'
) AS ejemplos WHERE NOT EXISTS (SELECT 1 FROM producto LIMIT 1);
