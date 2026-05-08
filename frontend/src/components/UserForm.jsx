import React, { useEffect, useState } from "react";
import { toast } from "react-toastify";
import API from "../api/axios";

function UserForm({ user, onSuccess, onCancel }) {
  const [formData, setFormData] = useState({
    email: user?.email || "",
    password: "",
    nombre: user?.nombre || "",
    apellido: user?.apellido || "",
    tienda_id: user?.tienda_id || "",
    activo: user?.activo ?? true
  });
  const [roles, setRoles] = useState([]);
  const [selectedRoles, setSelectedRoles] = useState([]);
  const [initialRoleIds, setInitialRoleIds] = useState([]);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    const loadRoles = async () => {
      try {
        const response = await API.get("/roles");
        setRoles(response.data || []);
      } catch (error) {
        console.error("Error cargando roles:", error);
      }
    };

    const loadUserRoles = async () => {
      if (user?.id) {
        try {
          const response = await API.get(`/roles/user/${user.id}`);
          const list = Array.isArray(response.data) ? response.data : [];
          const userRoles = list.map((ur) => ur.rol_id);
          setSelectedRoles(userRoles);
          setInitialRoleIds(userRoles);
        } catch (error) {
          console.error("Error cargando roles del usuario:", error);
        }
      }
    };

    loadRoles();
    if (user?.id) {
      loadUserRoles();
    } else {
      setSelectedRoles([]);
      setInitialRoleIds([]);
    }
  }, [user]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === "checkbox" ? checked : value
    });
  };

  const handleRoleChange = (rolId) => {
    setSelectedRoles(prev =>
      prev.includes(rolId)
        ? prev.filter(id => id !== rolId)
        : [...prev, rolId]
    );
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.email.trim() || !formData.nombre.trim() || !formData.apellido.trim()) {
      toast.error("Email, nombre y apellido son obligatorios");
      return;
    }

    if (!user && !formData.password) {
      toast.error("La contraseña es obligatoria para nuevos usuarios");
      return;
    }

    try {
      setIsSubmitting(true);

      let savedUser;
      if (user) {
        // Actualizar usuario existente
        const updateData = { ...formData };
        if (!updateData.password) delete updateData.password; // No cambiar password si está vacío
        await API.put(`/users/${user.id}`, updateData);
        savedUser = { ...user, ...updateData };
        toast.success("Usuario actualizado correctamente");
      } else {
        const response = await API.post("/users", formData);
        savedUser = response.data?.user || response.data;
        toast.success("Usuario creado correctamente");
      }

      const userId = user?.id || savedUser?.id;

      if (userId) {
        const prev = user ? initialRoleIds : [];
        const toRemove = prev.filter((id) => !selectedRoles.includes(id));
        const toAdd = selectedRoles.filter((id) => !prev.includes(id));

        for (const roleId of toRemove) {
          try {
            await API.delete(`/roles/assign/${userId}/${roleId}`);
          } catch (error) {
            console.error(`Error quitando rol ${roleId}:`, error);
          }
        }

        for (const roleId of toAdd) {
          try {
            await API.post(`/roles/assign/${userId}`, { rol_id: roleId });
          } catch (error) {
            console.error(`Error asignando rol ${roleId}:`, error);
          }
        }
      }

      onSuccess();
    } catch (error) {
      const message = error?.response?.data?.message || "Error al guardar el usuario";
      toast.error(message);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
            Email
          </label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            className="input-field w-full"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
            Nombre
          </label>
          <input
            type="text"
            name="nombre"
            value={formData.nombre}
            onChange={handleChange}
            className="input-field w-full"
            required
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
            Apellido
          </label>
          <input
            type="text"
            name="apellido"
            value={formData.apellido}
            onChange={handleChange}
            className="input-field w-full"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
            Tienda ID
          </label>
          <input
            type="number"
            name="tienda_id"
            value={formData.tienda_id}
            onChange={handleChange}
            className="input-field w-full"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
            Contraseña {!user && "(Obligatoria)"}
          </label>
          <input
            type="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            className="input-field w-full"
            placeholder={user ? "Dejar vacío para mantener actual" : ""}
          />
        </div>
      </div>

      <div>
        <label className="flex items-center">
          <input
            type="checkbox"
            name="activo"
            checked={formData.activo}
            onChange={handleChange}
            className="mr-2"
          />
          <span className="text-sm font-medium text-slate-700 dark:text-slate-300">
            Usuario activo
          </span>
        </label>
      </div>

      <div>
        <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
          Roles Asignados
        </label>
        <div className="space-y-2 max-h-32 overflow-y-auto border border-slate-200 dark:border-slate-700 rounded-md p-3">
          {roles.map((role) => (
            <label key={role.id} className="flex items-center">
              <input
                type="checkbox"
                checked={selectedRoles.includes(role.id)}
                onChange={() => handleRoleChange(role.id)}
                className="mr-2"
              />
              <span className="text-sm text-slate-700 dark:text-slate-300">
                {role.nombre} - {role.descripcion}
              </span>
            </label>
          ))}
        </div>
      </div>

      <div className="flex gap-3 pt-4">
        <button
          type="button"
          onClick={onCancel}
          className="btn-secondary flex-1"
          disabled={isSubmitting}
        >
          Cancelar
        </button>
        <button
          type="submit"
          className="btn-primary flex-1"
          disabled={isSubmitting}
        >
          {isSubmitting ? "Guardando..." : user ? "Actualizar Usuario" : "Crear Usuario"}
        </button>
      </div>
    </form>
  );
}

export default UserForm;