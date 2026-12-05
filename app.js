const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '.env') });
const express = require('express');
const cors = require('cors');
const app = express();
app.use(cors());
app.use(express.json({ limit: '32kb' }));
app.get('/', (req, res) => {
  res.json({ servicio: 'api-inventario', laboratorio: 'Laboratorio 13', estado: 'activo', endpoints: '/api/productos' });
});
app.use('/api/productos', require('./routes/producto.routes'));
app.use((err, req, res, next) => {
  if (err instanceof SyntaxError && err.status === 400) return res.status(400).json({ error: 'JSON inválido.' });
  console.error(err); res.status(500).json({ error: 'Error del servidor.' });
});
const port = Number(process.env.PORT || 3000);
app.listen(port, '0.0.0.0', () => {
  console.log(`API ejecutándose correctamente en puerto ${port}`);
});
