# API Inventario · Laboratorio 13 (Ubuntu Server + MySQL)

Backend REST desarrollado en **Node.js + Express + MySQL (`mysql2`)** preparado para desplegarse en **Ubuntu Server 22.04 / 24.04** sobre VirtualBox (Adaptador Puente) y consumirse desde Postman y Android (**Retrofit**).

## Despliegue rápido en Ubuntu Server

```bash
# 1. Instalar dependencias del sistema
sudo apt update && sudo apt install -y nodejs npm mysql-server git
sudo systemctl enable --now mysql

# 2. Clonar repositorio e instalar paquetes
git clone URL_DE_TU_REPOSITORIO api-inventario
cd api-inventario
npm install

# 3. Configurar MySQL (crea bd_inventario, usuario 'inventario', tabla 'producto' y datos iniciales)
sudo mysql < sql/ubuntu_setup.sql

# 4. Crear archivo .env
cp .env.example .env

# 5. Abrir puerto 3000 en UFW y ejecutar con PM2
sudo ufw allow OpenSSH
sudo ufw allow 3000/tcp
sudo npm install -g pm2
pm2 start app.js --name api-inventario
pm2 save
```

## Endpoints disponibles

| Método | Endpoint | Descripción |
| :--- | :--- | :--- |
| `GET` | `/api/productos` | Lista productos (acepta `?buscar=texto`) |
| `GET` | `/api/productos/stock-bajo` | Lista productos con `stock_actual <= stock_minimo` |
| `POST` | `/api/productos` | Registra un nuevo producto |
| `PUT` | `/api/productos/:id` | Actualiza datos y precios de un producto |
| `PATCH` | `/api/productos/:id/stock` | Actualiza únicamente `stock_actual` |
| `DELETE` | `/api/productos/:id` | Elimina un producto |
