const express = require('express');
const db = require('../config/database');
const router = express.Router();
const columnas = 'id, nombre, estado, precio_compra, precio_venta, stock_actual, stock_minimo, unidad_medida';

function validar(body) {
  const nombre = typeof body.nombre === 'string' ? body.nombre.trim() : '';
  const unidad = typeof body.unidad_medida === 'string' ? body.unidad_medida.trim() : '';
  const estado = body.estado;
  const numero = (x) => x !== null && x !== undefined && String(x).trim() !== '' && Number.isFinite(Number(x));
  if (!nombre || nombre.length > 100 || !unidad || unidad.length > 30) return 'Nombre y unidad son obligatorios (máximo 100 y 30 caracteres).';
  if (!['ACTIVO', 'INACTIVO'].includes(estado)) return 'Estado inválido.';
  if (!numero(body.precio_compra) || !numero(body.precio_venta) || Number(body.precio_compra) < 0 || Number(body.precio_venta) < 0 || Number(body.precio_compra) > 99999999.99 || Number(body.precio_venta) > 99999999.99) return 'Los precios deben ser números no negativos.';
  if (![body.stock_actual, body.stock_minimo].every(x => numero(x) && Number.isSafeInteger(Number(x)) && Number(x) >= 0 && Number(x) <= 2147483647)) return 'El stock debe ser un número entero no negativo.';
  return null;
}
function valores(b) { return [b.nombre.trim(), b.estado, Number(b.precio_compra), Number(b.precio_venta), Number(b.stock_actual), Number(b.stock_minimo), b.unidad_medida.trim()]; }
function idValido(id) { return /^\d+$/.test(id) && Number.isSafeInteger(Number(id)) && Number(id) > 0; }
const fail = (res, e) => { console.error(e); res.status(500).json({ error: 'No se pudo acceder a la base de datos.' }); };

router.get('/stock-bajo', async (req, res) => {
  try { const [rows] = await db.query(`SELECT ${columnas} FROM producto WHERE stock_actual <= stock_minimo ORDER BY nombre`); res.json(rows); }
  catch (e) { fail(res, e); }
});
router.get('/', async (req, res) => {
  try {
    const busqueda = typeof req.query.buscar === 'string' ? req.query.buscar.trim() : '';
    const escaped = busqueda.replace(/[\\%_]/g, '\\$&');
    const [rows] = await db.query(`SELECT ${columnas} FROM producto WHERE nombre LIKE ? ORDER BY nombre`, [`%${escaped}%`]);
    res.json(rows);
  } catch (e) { fail(res, e); }
});
router.post('/', async (req, res) => {
  const error = validar(req.body || {}); if (error) return res.status(400).json({ error });
  try {
    const [result] = await db.query('INSERT INTO producto (nombre,estado,precio_compra,precio_venta,stock_actual,stock_minimo,unidad_medida) VALUES (?,?,?,?,?,?,?)', valores(req.body));
    res.status(201).json({ mensaje: 'Producto registrado', id: result.insertId });
  } catch (e) { fail(res, e); }
});
router.put('/:id', async (req, res) => {
  if (!idValido(req.params.id)) return res.status(400).json({ error: 'ID inválido.' });
  const error = validar(req.body || {}); if (error) return res.status(400).json({ error });
  try {
    const [result] = await db.query('UPDATE producto SET nombre=?,estado=?,precio_compra=?,precio_venta=?,stock_actual=?,stock_minimo=?,unidad_medida=? WHERE id=?', [...valores(req.body), req.params.id]);
    if (!result.affectedRows) return res.status(404).json({ error: 'Producto no encontrado.' });
    res.json({ mensaje: 'Producto actualizado', afectados: result.affectedRows });
  } catch (e) { fail(res, e); }
});
router.patch('/:id/stock', async (req, res) => {
  if (!idValido(req.params.id)) return res.status(400).json({ error: 'ID inválido.' });
  const stock = req.body?.stock_actual;
  if (stock === null || stock === undefined || String(stock).trim() === '' || !Number.isSafeInteger(Number(stock)) || Number(stock) < 0 || Number(stock) > 2147483647) return res.status(400).json({ error: 'El stock debe ser un entero no negativo.' });
  try {
    const [result] = await db.query('UPDATE producto SET stock_actual=? WHERE id=?', [Number(stock), req.params.id]);
    if (!result.affectedRows) return res.status(404).json({ error: 'Producto no encontrado.' });
    res.json({ mensaje: 'Stock actualizado', afectados: result.affectedRows });
  } catch (e) { fail(res, e); }
});
router.delete('/:id', async (req, res) => {
  if (!idValido(req.params.id)) return res.status(400).json({ error: 'ID inválido.' });
  try {
    const [result] = await db.query('DELETE FROM producto WHERE id=?', [req.params.id]);
    if (!result.affectedRows) return res.status(404).json({ error: 'Producto no encontrado.' });
    res.json({ mensaje: 'Producto eliminado', afectados: result.affectedRows });
  } catch (e) { fail(res, e); }
});
module.exports = router;
