import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

function AccessInfo() {
  const credentials = [
    {
      role: "Administrador del Sistema",
      email: "admin@techstore.com",
      password: "Admin@12345",
      description: "Acceso total al sistema. Gestiona usuarios, roles y configuración completa.",
      permissions: ["Crear/eliminar usuarios", "Gestionar roles", "Ver todos los datos", "Configurar sistema"]
    },
    {
      role: "Gerente de Tienda",
      email: "gerente@techstore.com",
      password: "Gerente@12345",
      description: "Gestiona productos y reportes de su tienda. Sin acceso a otras tiendas.",
      permissions: ["Gestionar productos propios", "Ver reportes", "Actualizar precios", "No eliminar"]
    },
    {
      role: "Empleado de Ventas",
      email: "empleado@techstore.com",
      password: "Empleado@12345",
      description: "Consulta y actualiza stock. Sin permisos de modificación de precios.",
      permissions: ["Ver productos", "Actualizar stock", "No modificar precios", "Consulta datos"]
    },
    {
      role: "Auditor",
      email: "auditor@techstore.com",
      password: "Auditor@12345",
      description: "Solo lectura de todos los datos. Genera reportes sin modificar.",
      permissions: ["Ver todos los datos", "Generar reportes", "Solo lectura", "Sin modificación"]
    }
  ];

  return (
    <div className="space-y-6">
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="card-panel"
      >
        <div className="mb-8">
          <p className="text-sm uppercase tracking-[0.24em] text-slate-500 dark:text-slate-400">Información de acceso</p>
          <h1 className="mt-4 text-3xl font-semibold tracking-tight text-slate-900 dark:text-white">
            Cómo acceder al sistema
          </h1>
          <p className="mt-3 text-sm text-slate-600 dark:text-slate-400">
            Aquí encontrarás las credenciales de prueba y los permisos asociados a cada perfil de usuario.
          </p>
        </div>

        <div className="mb-6 rounded-2xl bg-amber-50 p-4 text-sm text-amber-900 dark:bg-amber-500/10 dark:text-amber-200">
          <p className="font-semibold">⚠️ Nota importante</p>
          <p>Estas son credenciales de demostración. En producción, cada usuario debe tener su propia cuenta con contraseña única.</p>
        </div>

        <Link to="/" className="btn-secondary inline-flex">
          Volver a Inicio de Sesión
        </Link>
      </motion.section>

      <div className="grid gap-6 md:grid-cols-2">
        {credentials.map((cred, idx) => (
          <motion.article
            key={idx}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, delay: idx * 0.1 }}
            className="card-panel"
          >
            <p className="mb-2 text-sm uppercase tracking-[0.24em] text-slate-500 dark:text-slate-400">{cred.role}</p>
            <h2 className="mb-4 text-lg font-semibold text-slate-900 dark:text-white">{cred.role}</h2>
            <p className="mb-4 text-sm text-slate-600 dark:text-slate-400">{cred.description}</p>

            <div className="mb-4 space-y-2 rounded-lg bg-slate-50 p-3 dark:bg-slate-900">
              <div>
                <p className="text-xs font-medium text-slate-500 dark:text-slate-400">Email</p>
                <p className="font-mono text-sm text-slate-900 dark:text-white">{cred.email}</p>
              </div>
              <div>
                <p className="text-xs font-medium text-slate-500 dark:text-slate-400">Contraseña</p>
                <p className="font-mono text-sm text-slate-900 dark:text-white">{cred.password}</p>
              </div>
            </div>

            <div>
              <p className="mb-2 text-sm font-medium text-slate-700 dark:text-slate-300">Permisos:</p>
              <ul className="space-y-1 text-sm text-slate-600 dark:text-slate-400">
                {cred.permissions.map((perm, i) => (
                  <li key={i} className="flex items-center gap-2">
                    <span className="inline-block h-1.5 w-1.5 rounded-full bg-slate-400 dark:bg-slate-600" />
                    {perm}
                  </li>
                ))}
              </ul>
            </div>
          </motion.article>
        ))}
      </div>

      <motion.section
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.3 }}
        className="card-panel"
      >
        <h2 className="mb-4 text-lg font-semibold text-slate-900 dark:text-white">Requisitos de contraseña</h2>
        <ul className="space-y-2 text-sm text-slate-600 dark:text-slate-400">
          <li className="flex gap-2">
            <span className="font-semibold text-emerald-600 dark:text-emerald-400">✓</span>
            Mínimo 8 caracteres
          </li>
          <li className="flex gap-2">
            <span className="font-semibold text-emerald-600 dark:text-emerald-400">✓</span>
            Al menos una letra mayúscula
          </li>
          <li className="flex gap-2">
            <span className="font-semibold text-emerald-600 dark:text-emerald-400">✓</span>
            Al menos un número
          </li>
          <li className="flex gap-2">
            <span className="font-semibold text-emerald-600 dark:text-emerald-400">✓</span>
            Al menos un carácter especial (!@#$%^&*)
          </li>
        </ul>
      </motion.section>

      <motion.section
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.4 }}
        className="card-panel"
      >
        <h2 className="mb-4 text-lg font-semibold text-slate-900 dark:text-white">¿Quieres crear tu propia cuenta?</h2>
        <p className="mb-4 text-sm text-slate-600 dark:text-slate-400">
          Si prefieres registrarte con tus propios datos, puedes hacerlo a través del formulario de registro.
        </p>
        <Link to="/register" className="btn-primary inline-flex">
          Crear nueva cuenta
        </Link>
      </motion.section>
    </div>
  );
}

export default AccessInfo;
