import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { toast } from "react-toastify";

import API from "../api/axios";
import Loader from "../components/Loader";
import { useAuth } from "../context/AuthContext";
import { normalizeRole } from "../utils/rolePermissions";

function Dashboard() {
  const { userRole } = useAuth();
  const [stats, setStats] = useState({ products: 0, users: 0, roles: 0 });
  const [isLoading, setIsLoading] = useState(true);
  const currentRole = normalizeRole(userRole);
  const canReadUsers = currentRole === "Administrador" || currentRole === "Auditor";
  const canReadRoles = currentRole === "Administrador" || currentRole === "Auditor";

  useEffect(() => {
    const loadStats = async () => {
      try {
        const [productsResponse, usersResponse, rolesResponse] = await Promise.all([
          API.get("/products"),
          canReadUsers ? API.get("/users") : Promise.resolve({ data: [] }),
          canReadRoles ? API.get("/roles") : Promise.resolve({ data: [] })
        ]);

        setStats({
          products: Array.isArray(productsResponse.data) ? productsResponse.data.length : 0,
          users: Array.isArray(usersResponse.data) ? usersResponse.data.length : 0,
          roles: Array.isArray(rolesResponse.data) ? rolesResponse.data.length : 0
        });
      } catch (error) {
        console.error(error);
        toast.error("No se pudieron cargar algunas estadísticas.");
      } finally {
        setIsLoading(false);
      }
    };

    loadStats();
  }, [canReadRoles, canReadUsers]);

  const widgets = [
    {
      label: "Productos",
      value: stats.products,
      description: "Total de productos registrados",
      accent: "from-sky-500 to-cyan-500"
    }
  ];

  if (canReadUsers) {
    widgets.push({
      label: "Usuarios",
      value: stats.users,
      description: "Cuentas activas en el sistema",
      accent: "from-emerald-500 to-lime-500"
    });
  }

  if (canReadRoles) {
    widgets.push({
      label: "Roles",
      value: stats.roles,
      description: "Permisos y categorías de usuario",
      accent: "from-fuchsia-500 to-pink-500"
    });
  }

  return (
    <div className="space-y-6">
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="card-panel"
      >
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.24em] text-slate-500 dark:text-slate-400">
              Bienvenido
            </p>
            <h1 className="mt-3 text-3xl font-semibold text-slate-900 dark:text-white">
              Visión general del panel
            </h1>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
              Monitorea tus productos, usuarios y roles desde una vista moderna y responsive.
            </p>
          </div>
          {isLoading && <Loader label="Cargando estadísticas..." />}
        </div>
      </motion.section>

      <div
        className={`grid gap-6 ${
          widgets.length >= 3 ? "md:grid-cols-3" : widgets.length === 2 ? "md:grid-cols-2" : "md:grid-cols-1"
        }`}
      >
        {widgets.map((widget) => (
          <motion.article
            key={widget.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35 }}
            className="card-panel overflow-hidden"
          >
            <div className={`mb-5 h-2 w-full rounded-full bg-gradient-to-r ${widget.accent}`} />
            <p className="text-sm font-medium text-slate-500 dark:text-slate-400">{widget.label}</p>
            <p className="mt-4 text-4xl font-semibold tracking-tight text-slate-900 dark:text-white">{widget.value}</p>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">{widget.description}</p>
          </motion.article>
        ))}
      </div>
    </div>
  );
}

export default Dashboard;
