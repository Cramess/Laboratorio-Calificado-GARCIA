const ROLE_ALIASES = {
  "administrador del sistema": "Administrador",
  admin: "Administrador",
  administrador: "Administrador",
  gerente: "Gerente",
  "gerente de tienda": "Gerente",
  empleado: "Empleado",
  "empleado de ventas": "Empleado",
  auditor: "Auditor"
};

export const normalizeRole = (role) => {
  if (!role || typeof role !== "string") {
    return "";
  }

  const normalized = role.trim().toLowerCase();
  return ROLE_ALIASES[normalized] || role.trim();
};

export const canAccessRoute = (role, allowedRoles = []) => {
  if (!allowedRoles.length) {
    return true;
  }

  const currentRole = normalizeRole(role);
  return allowedRoles.map(normalizeRole).includes(currentRole);
};

export const ROUTE_ROLES = {
  dashboard: ["Administrador", "Gerente", "Empleado", "Auditor"],
  products: ["Administrador", "Gerente", "Empleado", "Auditor"],
  users: ["Administrador", "Auditor"],
  roles: ["Administrador", "Auditor"],
  reports: ["Administrador", "Auditor"]
};
