--init.sql
-- Insert test data for TechStore
-- This script should be run after Sequelize sync creates the tables

-- Insert roles
INSERT INTO roles (nombre, descripcion, "createdAt", "updatedAt") VALUES
('Administrador', 'Acceso completo al sistema', NOW(), NOW()),
('Gerente', 'Gestión de tienda específica', NOW(), NOW()),
('Empleado', 'Operaciones básicas de venta', NOW(), NOW()),
('Auditor', 'Acceso de solo lectura', NOW(), NOW());

-- Insert test users
-- Password for all users: Admin1234  (bcrypt hash below)
INSERT INTO usuarios (email, password, nombre_completo, tienda_id, role, mfa_secret, mfa_habilitado, activo, "createdAt", "updatedAt") VALUES
('admin@techstore.com',    '$2b$10$uniVYgCwTR/KVGndCYNDOe8tbdVHQyzO5SiTarvcOn.II5z16qTd2', 'Administrador Sistema', 1, 'Administrador', 'JBSWY3DPEHPK3PXP', false, true, NOW(), NOW()),
('gerente@techstore.com',  '$2b$10$uniVYgCwTR/KVGndCYNDOe8tbdVHQyzO5SiTarvcOn.II5z16qTd2', 'Gerente de Tienda',    1, 'Gerente',        'JBSWY3DPEHPK3PXP', false, true, NOW(), NOW()),
('empleado@techstore.com', '$2b$10$uniVYgCwTR/KVGndCYNDOe8tbdVHQyzO5SiTarvcOn.II5z16qTd2', 'Empleado de Ventas',   1, 'Empleado',       'JBSWY3DPEHPK3PXP', false, true, NOW(), NOW()),
('auditor@techstore.com',  '$2b$10$uniVYgCwTR/KVGndCYNDOe8tbdVHQyzO5SiTarvcOn.II5z16qTd2', 'Auditor Sistema',      1, 'Auditor',        'JBSWY3DPEHPK3PXP', false, true, NOW(), NOW());

-- Insert products
INSERT INTO productos (nombre, descripcion, precio, categoria, tienda_id, disponible, "createdAt", "updatedAt") VALUES
('Laptop Dell', 'Laptop para oficina', 1200.00, 'Electrónicos', 1, true, NOW(), NOW()),
('Mouse Logitech', 'Mouse inalámbrico', 25.00, 'Accesorios', 1, true, NOW(), NOW()),
('Teclado Mecánico', 'Teclado gaming RGB', 80.00, 'Accesorios', 1, true, NOW(), NOW()),
('Monitor 24"', 'Monitor Full HD', 150.00, 'Electrónicos', 1, true, NOW(), NOW()),
('Impresora HP', 'Impresora multifunción', 200.00, 'Oficina', 1, true, NOW(), NOW());