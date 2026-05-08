import React, { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import Swal from "sweetalert2";
import { toast } from "react-toastify";

import API from "../api/axios";
import Loader from "../components/Loader";
import RoleForm from "../components/RoleForm";
import { useAuth } from "../context/AuthContext";
import { normalizeRole } from "../utils/rolePermissions";

const PAGE_SIZE = 8;

function Roles() {
  const { userRole } = useAuth();
  const roleNorm = normalizeRole(userRole);
  const isAdmin = roleNorm === "Administrador";
  const isAuditor = roleNorm === "Auditor";
  const [roles, setRoles] = useState([]);
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(1);
  const [isLoading, setIsLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingRole, setEditingRole] = useState(null);

  useEffect(() => {
    const loadRoles = async () => {
      try {
        const response = await API.get("/roles");
        setRoles(Array.isArray(response.data) ? response.data : []);
      } catch (error) {
        console.error(error);
        toast.error("No se pudieron cargar los roles.");
      } finally {
        setIsLoading(false);
      }
    };

    loadRoles();
  }, []);

  const filteredRoles = useMemo(() => {
    return roles.filter((role) => {
      const normalizedQuery = query.toLowerCase();
      return (
        role.nombre?.toLowerCase().includes(normalizedQuery) ||
        role.descripcion?.toLowerCase().includes(normalizedQuery)
      );
    });
  }, [roles, query]);

  const pageCount = Math.max(1, Math.ceil(filteredRoles.length / PAGE_SIZE));
  const currentItems = filteredRoles.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  const handleDelete = async (role) => {
    const result = await Swal.fire({
      title: `Eliminar rol ${role.nombre}`,
      text: "Esta acción quitará el rol del sistema.",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Eliminar",
      cancelButtonText: "Cancelar"
    });

    if (result.isConfirmed) {
      try {
        await API.delete(`/roles/${role.id}`);
        setRoles((prev) => prev.filter((item) => item.id !== role.id));
        toast.success("Rol eliminado correctamente.");
      } catch (error) {
        console.error(error);
        toast.error("No se pudo eliminar el rol.");
      }
    }
  };

  const handleCreateRole = () => {
    setEditingRole(null);
    setShowForm(true);
  };

  const handleEditRole = (role) => {
    setEditingRole(role);
    setShowForm(true);
  };

  const handleFormSuccess = async () => {
    setShowForm(false);
    setEditingRole(null);
    // Recargar roles
    try {
      const response = await API.get("/roles");
      setRoles(Array.isArray(response.data) ? response.data : []);
    } catch (error) {
      console.error(error);
      toast.error("Error al recargar roles");
    }
  };

  const handleFormCancel = () => {
    setShowForm(false);
    setEditingRole(null);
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
            <p className="text-sm uppercase tracking-[0.24em] text-slate-500 dark:text-slate-400">Roles</p>
            <h1 className="mt-3 text-3xl font-semibold text-slate-900 dark:text-white">Administración de roles</h1>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
              {isAuditor
                ? "Modo auditoría: lista de roles y descripciones, sin modificaciones."
                : "Visualiza, busca y elimina roles con seguridad y confirmación."}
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
                placeholder="Buscar por nombre o descripción"
                className="input-field w-full"
              />
            </div>
            {isAdmin && (
              <button onClick={handleCreateRole} className="btn-primary whitespace-nowrap">
                Crear Rol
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
              {editingRole ? "Editar Rol" : "Crear Nuevo Rol"}
            </h2>
          </div>
          <RoleForm
            role={editingRole}
            onSuccess={handleFormSuccess}
            onCancel={handleFormCancel}
          />
        </motion.section>
      )}

      <div className="card-panel">
        {isLoading ? (
          <div className="flex items-center justify-center py-12">
            <Loader label="Cargando roles..." />
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="min-w-full border-collapse text-left text-sm text-slate-700 dark:text-slate-300">
              <thead>
                <tr>
                  <th className="border-b border-slate-200 px-4 py-3 font-medium dark:border-slate-700">Rol</th>
                  <th className="border-b border-slate-200 px-4 py-3 font-medium dark:border-slate-700">Descripción</th>
                  {isAdmin && <th className="border-b border-slate-200 px-4 py-3 font-medium dark:border-slate-700">Acciones</th>}
                </tr>
              </thead>
              <tbody>
                {currentItems.map((role) => (
                  <tr key={role.id} className="hover:bg-slate-50 dark:hover:bg-slate-900">
                    <td className="border-b border-slate-200 px-4 py-4 dark:border-slate-700">{role.nombre}</td>
                    <td className="border-b border-slate-200 px-4 py-4 dark:border-slate-700 text-slate-500 dark:text-slate-400">
                      {role.descripcion || "Sin descripción"}
                    </td>
                    {isAdmin && (
                      <td className="border-b border-slate-200 px-4 py-4 dark:border-slate-700">
                        <div className="flex gap-2">
                          <button type="button" onClick={() => handleEditRole(role)} className="btn-secondary text-xs">
                            Editar
                          </button>
                          <button type="button" onClick={() => handleDelete(role)} className="btn-secondary text-xs">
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

        {!isLoading && filteredRoles.length === 0 && (
          <div className="py-12 text-center text-slate-500 dark:text-slate-400">
            No se encontraron roles para esta búsqueda.
          </div>
        )}

        {!isLoading && filteredRoles.length > 0 && (
          <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-sm text-slate-500 dark:text-slate-400">
              Mostrando {currentItems.length} de {filteredRoles.length} roles.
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

export default Roles;
