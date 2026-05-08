# TechStore - Sistema de Gestión Administrativo

**Versión:** 1.0.0  
**Estado:** Funcional  
**Última actualización:** Mayo 2026

---

## Descripción

TechStore es un sistema de gestión administrativo para tiendas online con:

- Autenticación con MFA
- Gestión de usuarios y roles
- Dashboard administrativo
- Gestión de productos
- Diseño responsive
- Modo claro/oscuro

---

## Tecnologías

### Frontend
- React
- Tailwind CSS
- Framer Motion
- React Toastify
- SweetAlert2

### Backend
- Node.js
- Express
- Sequelize ORM
- JWT
- MySQL / MariaDB

---

## Instalación

### Backend
```bash
cd backend
npm install
```

### Frontend
```bash
cd frontend
npm install
```

### Base de Datos
```bash
docker compose up -d
```

---

## Variables de Entorno

### Backend
```env
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=password
DB_NAME=techstore
PORT=3000
JWT_SECRET=tu_secreto
```

### Frontend
```env
VITE_API_URL=http://localhost:3000
```

---

## Ejecutar Proyecto

### Desarrollo
```bash
# Backend
cd backend
npm run dev

# Frontend
cd frontend
npm run dev
```

### Producción
```bash
# Backend
npm start

# Frontend
npm run build
```

---

## Usuarios de Prueba

### Administrador
```txt
admin@techstore.com
Admin@12345
```

### Gerente
```txt
gerente@techstore.com
Gerente@12345
```

### Empleado
```txt
empleado@techstore.com
Empleado@12345
```

### Auditor
```txt
auditor@techstore.com
Auditor@12345
```

---

## Estructura del Proyecto

```txt
backend/
frontend/
database/
docker-compose.yml
README.md
```

---

## Endpoints API

### Autenticación
```txt
POST /auth/register
POST /auth/login
POST /auth/verify-mfa
GET  /auth/setup-mfa/:id
```

### Productos
```txt
GET    /products
GET    /products/:id
POST   /products
PUT    /products/:id
DELETE /products/:id
```

### Usuarios
```txt
GET    /users
GET    /users/:id
PUT    /users/:id
DELETE /users/:id
```

### Roles
```txt
GET    /roles
POST   /roles
PUT    /roles/:id
DELETE /roles/:id
```

---

## Seguridad

Implementado:
- JWT
- MFA
- bcryptjs
- RBAC
- ABAC
- Middleware de autenticación

---

## Troubleshooting

### Puerto ocupado
```bash
PORT=3001
```

### Base de datos
```bash
docker ps
docker logs nombre_contenedor
```

### Problemas de CORS
Verificar `frontend/src/api/axios.js`.

---

## Licencia

MIT License.
