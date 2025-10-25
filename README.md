2. Asegúrate de estar en la carpeta del proyecto:

```bash
cd nodejs-server-server-generated
```

Carpetas necesarias

```bash
mkdir config
mkdir middleware
mkdir models
mkdir uploads
```

Ejecuta en la terminal:

```bash
npm install
```
```

2. Edita el archivo `.env` con tus credenciales:

```env
# Configuración del Servidor
PORT=3000
NODE_ENV=development

# Base de Datos MySQL
DB_HOST=localhost
DB_PORT=3306
DB_NAME=gestion_tickets
DB_USER=root
DB_PASSWORD=TU_PASSWORD_DE_MYSQL_AQUI

# JWT (Cambia estas claves por unas seguras)
JWT_SECRET=mi_clave_super_secreta_123456
JWT_EXPIRES_IN=1h
JWT_REFRESH_SECRET=mi_refresh_secret_654321
JWT_REFRESH_EXPIRES_IN=7d

# Email (Opcional por ahora)
EMAIL_FROM=noreply@ejemplo.com

# Archivos
UPLOAD_DIR=./uploads
MAX_FILE_SIZE=10485760

# CORS
CORS_ORIGIN=http://localhost:4200,http://localhost:3001
```

---

#