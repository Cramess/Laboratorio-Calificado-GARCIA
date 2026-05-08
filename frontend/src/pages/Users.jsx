import React, { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import Swal from "sweetalert2";
import { toast } from "react-toastify";

import API from "../api/axios";
import Loader from "../components/Loader";
import UserForm from "../components/UserForm";
import { useAuth } from "../context/AuthContext";
import { normalizeRole } from "../utils/rolePermissions";

const PAGE_SIZE = 8;

function Users() {
  const { userRole } = useAuth();
  const roleNorm = normalizeRole(userRole);
  const isAdmin = roleNorm === "Administrador";
  const isAuditor = roleNorm === "Auditor";
  const [users, setUsers] = useState([]);
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(1);
  const [isLoading, setIsLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingUser, setEditingUser] = useState(null);

  useEffect(() => {
    const loadUsers = async () => {
      try {
        const response = await API.get("/users");
        setUsers(Array.isArray(response.data) ? response.data : []);
      } catch (error) {
        console.error(error);
        toast.error("No se pudieron cargar los usuarios.");
      } finally {
        setIsLoading(false);
      }
    };

    loadUsers();
  }, []);

  const filteredUsers = useMemo(() => {
    return users.filter((user) => {
      const normalizedQuery = query.toLowerCase();
      return (
        user.email?.toLowerCase().includes(normalizedQuery) ||
        user.nombre?.toLowerCase().includes(normalizedQuery) ||
        user.apellido?.toLowerCase().includes(normalizedQuery) ||
        user.role?.toLowerCase().includes(normalizedQuery) ||
        String(user.tienda_id).includes(normalizedQuery)
      );
    });
  }, [users, query]);

  const pageCount = Math.max(1, Math.ceil(filteredUsers.length / PAGE_SIZE));
  const currentItems = filteredUsers.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  const handleDelete = async (user) => {
    const displayName = [user.nombre, user.apellido].filter(Boolean).join(" ") || user.nombre_completo || user.email;
    const result = await Swal.fire({
      title: `Eliminar ${displayName}`,
      text: "Esta acción eliminará el usuario de forma irreversible.",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Eliminar",
      cancelButtonText: "Cancelar"
    });

    if (result.isConfirmed) {
      try {
        await API.delete(`/users/${user.id}`);
        setUsers((prev) => prev.filter((item) => item.id !== user.id));
        toast.success("Usuario eliminado correctamente.");
      } catch (error) {
        console.error(error);
        toast.error("No se pudo eliminar el usuario.");
      }
    }
  };

  const handleCreateUser = () => {
    setEditingUser(null);
    setShowForm(true);
  };

  const handleEditUser = (user) => {
    setEditingUser(user);
    setShowForm(true);
  };
  const handleUnlockUser = async (user) => {
    try {
      await API.put(`/users/${user.id}/unlock`);
      toast.success("Usuario desbloqueado");
      // RECARGAR
      const response = await API.get("/users");
      setUsers(
        Array.isArray(response.data)
        ? response.data
        : []
      );
    } catch (error) {
      console.error(error);
      toast.error("No se pudo desbloquear");
    }
  };

  const handleFormSuccess = async () => {
    setShowForm(false);
    setEditingUser(null);
    // Recargar usuarios
    try {
      const response = await API.get("/users");
      setUsers(Array.isArray(response.data) ? response.data : []);
    } catch (error) {
      console.error(error);
      toast.error("Error al recargar usuarios");
    }
  };

  const handleFormCancel = () => {
    setShowForm(false);
    setEditingUser(null);
  };

  return (
    <div className="space-y-6">
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="card-panel"
      >
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.24em] text-slate-500 dark:text-slate-400">Usuarios</p>
            <h1 className="mt-3 text-3xl font-semibold text-slate-900 dark:text-white">Gestión de usuarios</h1>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
              {isAuditor
                ? "Modo auditoría: puedes consultar todos los usuarios sin modificar registros."
                : "Revisa cuentas activas, busca por rol y administra permisos desde un tablero limpio."}
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <div className="relative w-full sm:w-[340px]">
              <input
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setPage(1);
                }}
                placeholder="Buscar por nombre, email o rol"
                className="input-field w-full"
              />
            </div>
            {isAdmin && (
              <button onClick={handleCreateUser} className="btn-primary whitespace-nowrap">
                Crear Usuario
              </button>
            )}
          </div>
        </div>
      </motion.section>

      {showForm && (
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="card-panel"
        >
          <div className="mb-6">
            <h2 className="text-xl font-semibold text-slate-900 dark:text-white">
              {editingUser ? "Editar Usuario" : "Crear Nuevo Usuario"}
            </h2>
          </div>
          <UserForm
            user={editingUser}
            onSuccess={handleFormSuccess}
            onCancel={handleFormCancel}
          />
        </motion.section>
      )}

      <div className="card-panel">
        {isLoading ? (
          <div className="flex items-center justify-center py-12">
            <Loader label="Cargando usuarios..." />
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="min-w-full border-collapse text-left text-sm text-slate-700 dark:text-slate-300">
              <thead>
                <tr>
                  <th className="border-b border-slate-200 px-4 py-3 font-medium dark:border-slate-700">Nombre</th>
                  <th className="border-b border-slate-200 px-4 py-3 font-medium dark:border-slate-700">Email</th>
                  <th className="border-b border-slate-200 px-4 py-3 font-medium dark:border-slate-700">Rol</th>
                  <th className="border-b border-slate-200 px-4 py-3 font-medium dark:border-slate-700">Estado</th>
                  <th className="border-b border-slate-200 px-4 py-3 font-medium dark:border-slate-700">Tienda</th>
                  {isAdmin && (
                    <th className="border-b border-slate-200 px-4 py-3 font-medium dark:border-slate-700">Acciones</th>
                  )}
                </tr>
              </thead>
              <tbody>
                {currentItems.map((user) => (
                  <tr key={user.id} className="hover:bg-slate-50 dark:hover:bg-slate-900">
                    <td className="border-b border-slate-200 px-4 py-4 dark:border-slate-700">
                      {[user.nombre, user.apellido].filter(Boolean).join(" ") || user.nombre_completo || "—"}
                    </td>
                    <td className="border-b border-slate-200 px-4 py-4 dark:border-slate-700">{user.email}</td>
                    <td className="border-b border-slate-200 px-4 py-4 dark:border-slate-700">{user.role}</td>
                    <td className="border-b border-slate-200 px-4 py-4 dark:border-slate-700">
                      <span className={`rounded-full px-3 py-1 text-xs font-semibold ${user.activo ? "bg-emerald-100 text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-200" : "bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-400"}`}>
                        {user.bloqueado
                        ? "Bloqueado"
                        : user.activo
                        ? "Activo"
                        : "Inactivo"}
                      </span>
                    </td>
                    <td className="border-b border-slate-200 px-4 py-4 dark:border-slate-700">{user.tienda_id}</td>
                    {isAdmin && (
                      <td className="border-b border-slate-200 px-4 py-4 dark:border-slate-700">
                        <div className="flex gap-2">
                          {user.bloqueado && (
                            <button type="button" onClick={() => handleUnlockUser(user)} className="btn-secondary text-xs">
                              Desbloquear
                            </button>
                          )}
                          <button type="button" onClick={() => handleEditUser(user)} className="btn-secondary text-xs">
                            Editar
                          </button>
                          <button type="button" onClick={() => handleDelete(user)} className="btn-secondary text-xs">
                            Eliminar
                          </button>
                        </div>
                      </td>
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {!isLoading && filteredUsers.length === 0 && (
          <div className="py-12 text-center text-slate-500 dark:text-slate-400">
            No se encontraron usuarios para esta búsqueda.
          </div>
        )}

        {!isLoading && filteredUsers.length > 0 && (
          <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-sm text-slate-500 dark:text-slate-400">
              Mostrando {currentItems.length} de {filteredUsers.length} usuarios.
            </p>
            <div className="flex items-center gap-2">
              <button type="button" onClick={() => setPage((current) => Math.max(1, current - 1))} disabled={page === 1} className="btn-secondary">
                Anterior
              </button>
              <span className="text-sm text-slate-600 dark:text-slate-300">Página {page} / {pageCount}</span>
              <button type="button" onClick={() => setPage((current) => Math.min(pageCount, current + 1))} disabled={page === pageCount} className="btn-secondary">
                Siguiente
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default Users;
