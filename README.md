# API Inventario · Laboratorio 13

API REST de inventario con Node.js, Express y MySQL. Puede desplegarse en Railway o en Ubuntu Server.

## Despliegue en Railway

1. Crea un proyecto Railway y añade un servicio **MySQL**.
2. Añade un servicio desde el repositorio `Zentsventh/api-inventario`, rama `main`.
3. Configura en el servicio de la API estas variables, usando referencias al servicio MySQL de Railway:

   ```env
   DB_HOST=${{MySQL.MYSQLHOST}}
   DB_PORT=${{MySQL.MYSQLPORT}}
   DB_USER=${{MySQL.MYSQLUSER}}
   DB_PASSWORD=${{MySQL.MYSQLPASSWORD}}
   DB_NAME=${{MySQL.MYSQLDATABASE}}
   ```

   Sustituye `MySQL` por el nombre exacto del servicio de base de datos si lo cambiaste. Railway proporciona `PORT` automáticamente.
4. El comando `npm start` crea la tabla `producto`, inserta los seis productos iniciales si está vacía e inicia la API.
5. Genera un dominio público para el servicio de la API. La ruta de salud es `/` y el listado es `/api/productos`.

La configuración también reconoce directamente las variables nativas `MYSQLHOST`, `MYSQLPORT`, `MYSQLUSER`, `MYSQLPASSWORD` y `MYSQLDATABASE`.

## Desarrollo local o Ubuntu

```bash
npm install
cp .env.example .env
npm start
```

El usuario configurado en MySQL debe tener permisos para crear tablas e insertar filas en la base indicada. `npm start` prepara el esquema de forma idempotente antes de iniciar Express.

## Endpoints

| Método | Endpoint | Descripción |
| --- | --- | --- |
| `GET` | `/api/productos` | Lista productos y acepta `?buscar=texto` |
| `GET` | `/api/productos/stock-bajo` | Productos con stock actual menor o igual al mínimo |
| `POST` | `/api/productos` | Registra un producto |
| `PUT` | `/api/productos/:id` | Actualiza un producto |
| `PATCH` | `/api/productos/:id/stock` | Actualiza el stock |
| `DELETE` | `/api/productos/:id` | Elimina un producto |
