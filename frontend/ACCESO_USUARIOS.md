# 📖 Guía de Acceso - TechStore

## 🔐 Perfiles de Usuario

### Administrador del Sistema
**Email:** `admin@techstore.com`  
**Contraseña:** `Admin@12345`  

**Responsabilidades:**
- Gestiona usuarios y roles
- Configuración completa del sistema
- Acceso total a todas las funcionalidades
- Ver y eliminar cualquier dato

**Permisos:**
- ✅ Crear/eliminar usuarios
- ✅ Gestionar roles y permisos
- ✅ Ver todos los datos
- ✅ Configurar sistema
- ✅ Acceder a reportes completos

---

### Gerente de Tienda
**Email:** `gerente@techstore.com`  
**Contraseña:** `Gerente@12345`  

**Responsabilidades:**
- Gestiona productos de su tienda
- Visualiza reportes de su ubicación
- No puede eliminar productos de otras tiendas

**Permisos:**
- ✅ Gestionar productos propios
- ✅ Ver reportes de su tienda
- ✅ Actualizar precios
- ❌ No eliminar productos
- ❌ No acceder a otras tiendas

---

### Empleado de Ventas
**Email:** `empleado@techstore.com`  
**Contraseña:** `Empleado@12345`  

**Responsabilidades:**
- Consulta productos
- Actualiza stock en tiempo real
- No puede modificar precios

**Permisos:**
- ✅ Ver productos
- ✅ Actualizar stock
- ✅ Consultar datos
- ❌ No modificar precios
- ❌ No crear/eliminar registros

---

### Auditor
**Email:** `auditor@techstore.com`  
**Contraseña:** `Auditor@12345`  

**Responsabilidades:**
- Solo lectura de todos los datos
- Genera reportes
- Sin permisos de modificación

**Permisos:**
- ✅ Ver todos los datos
- ✅ Generar reportes
- ✅ Solo lectura
- ❌ Sin modificación
- ❌ Sin eliminación

---

## 🔑 Requisitos de Contraseña

Al registrarse, asegúrate de que tu contraseña cumpla:
- ✅ Mínimo **8 caracteres**
- ✅ Al menos **una letra mayúscula**
- ✅ Al menos **un número**
- ✅ Al menos **un carácter especial** (!@#$%^&*)

**Ejemplo válido:** `MiPass@2024`

---

## 🚀 Cómo Acceder

1. **Visita la página de login** en `http://localhost:5173`
2. **Selecciona un rol** de la lista anterior
3. **Ingresa el email y contraseña** correspondiente
4. **Completa la verificación MFA** si está habilitada
5. **¡Listo!** Ya tienes acceso al panel

---

## ✨ Funcionalidades del Sistema

### Dashboard
- Vista general de estadísticas
- Gráficos de productos, usuarios y roles
- Información en tiempo real

### Productos
- Búsqueda y filtrado en tiempo real
- Paginación dinámica
- Eliminación con confirmación
- Ver detalles de categoría y stock

### Usuarios
- Gestión completa de cuentas
- Búsqueda por nombre, email o rol
- Visualizar estado (activo/inactivo)
- Eliminar usuarios

### Roles
- Administración de permisos
- Búsqueda de roles
- Eliminar roles con confirmación

---

## 🎨 Características Visuales

- **Diseño Moderno:** Interfaz tipo iOS/OneUI 8
- **Modo Oscuro/Claro:** Alterna entre temas
- **Animaciones:** Transiciones suaves
- **Notificaciones:** Toast alerts y confirmaciones SweetAlert2
- **Responsive:** Compatible con móvil, tablet y desktop

---

## 🛡️ Seguridad

- **JWT Tokens:** Autenticación segura
- **MFA (Autenticador Google):** Protección adicional
- **Validaciones:** En cliente y servidor
- **RBAC & ABAC:** Control de acceso granular

---

## ❓ Preguntas Frecuentes

### ¿Puedo cambiar de rol?
Los roles se asignan por el administrador. Contacta al admin para cambiar tu rol.

### ¿Olvidé mi contraseña?
Este es un sistema de demostración. Usa las credenciales proporcionadas o regístrate con una nueva.

### ¿Cómo registro un nuevo usuario?
Haz clic en "Regístrate aquí" en la página de login y completa el formulario con una contraseña fuerte.

### ¿Qué es MFA?
Es una capa adicional de seguridad. Si tu cuenta tiene MFA habilitada, deberás confirmar con tu aplicador (Google Authenticator, Authy, etc.).

---

## 📞 Soporte

Para preguntas técnicas o problemas de acceso, contacta al administrador del sistema.

**Última actualización:** Mayo 2026
