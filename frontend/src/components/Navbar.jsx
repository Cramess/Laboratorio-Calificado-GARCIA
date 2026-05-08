import React from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import ThemeToggle from "./ThemeToggle";
import { canAccessRoute, normalizeRole, ROUTE_ROLES } from "../utils/rolePermissions";

const navItems = [
  { label: "Dashboard", path: "/dashboard", allowedRoles: ROUTE_ROLES.dashboard },
  { label: "Productos", path: "/products", allowedRoles: ROUTE_ROLES.products },
  { label: "Usuarios", path: "/users", allowedRoles: ROUTE_ROLES.users },
  { label: "Roles", path: "/roles", allowedRoles: ROUTE_ROLES.roles },
  { label: "Reportes", path: "/reports", allowedRoles: ROUTE_ROLES.reports }
];

function Navbar() {
  const { isAuthenticated, logout, userRole, userStoreId } = useAuth();
  const navigate = useNavigate();
  const currentRole = normalizeRole(userRole);
  const visibleItems = navItems.filter((item) => canAccessRoute(userRole, item.allowedRoles));
  const panelTitleByRole = {
    Administrador: "Panel de Administrador",
    Gerente: "Panel de Gerente",
    Empleado: "Panel de Empleado",
    Auditor: "Panel de Auditor"
  };
  const panelTitle = isAuthenticated
    ? panelTitleByRole[currentRole] || "Panel administrativo"
    : "Panel administrativo";

  const handleLogout = () => {
    logout();
    navigate("/", { replace: true });
  };

  return (
    <header className="border-b border-slate-200 bg-white/90 backdrop-blur-xl shadow-sm dark:border-slate-800 dark:bg-slate-900/90">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-3">
          <div className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-slate-900 text-white shadow-lg shadow-slate-900/10">
            TS
          </div>
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-500 dark:text-slate-400">
              TechStore
            </p>
            <p className="text-base font-semibold text-slate-900 dark:text-slate-100">
              {panelTitle}
            </p>
            {isAuthenticated && userStoreId && (
              <p className="text-xs text-slate-500 dark:text-slate-400">Tienda actual: {userStoreId}</p>
            )}
          </div>
        </div>

        <div className="flex items-center gap-3">
          <ThemeToggle />
          {isAuthenticated && (
            <nav className="hidden items-center gap-2 md:flex">
              {visibleItems.map((item) => (
                <NavLink
                  key={item.path}
                  to={item.path}
                  className={({ isActive }) =>
                    `rounded-full px-4 py-2 text-sm font-medium transition ${
                      isActive
                        ? "bg-slate-900 text-white dark:bg-slate-100 dark:text-slate-900"
                        : "text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white"
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              ))}
              <button
                onClick={handleLogout}
                className="rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:hover:bg-slate-700"
              >
                Cerrar sesión
              </button>
            </nav>
          )}
        </div>
      </div>
    </header>
  );
}

export default Navbar;
