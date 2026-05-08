import React, { useState } from "react";
import { toast } from "react-toastify";
import API from "../api/axios";

function RoleForm({ role, onSuccess, onCancel }) {
  const [formData, setFormData] = useState({
    nombre: role?.nombre || "",
    descripcion: role?.descripcion || ""
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.nombre.trim()) {
      toast.error("El nombre del rol es obligatorio");
      return;
    }

    try {
      setIsSubmitting(true);

      if (role) {
        // Actualizar rol existente
        await API.put(`/roles/${role.id}`, formData);
        toast.success("Rol actualizado correctamente");
      } else {
        // Crear nuevo rol
        await API.post("/roles", formData);
        toast.success("Rol creado correctamente");
      }

      onSuccess();
    } catch (error) {
      const message = error?.response?.data?.message || "Error al guardar el rol";
      toast.error(message);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
          Nombre del Rol
        </label>
        <input
          type="text"
          name="nombre"
          value={formData.nombre}
          onChange={handleChange}
          className="input-field w-full"
          placeholder="Ej: Administrador, Gerente, Empleado"
          required
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
          Descripción
        </label>
        <textarea
          name="descripcion"
          value={formData.descripcion}
          onChange={handleChange}
          className="input-field w-full"
          rows="3"
          placeholder="Describe las responsabilidades del rol"
        />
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
          {isSubmitting ? "Guardando..." : role ? "Actualizar Rol" : "Crear Rol"}
        </button>
      </div>
    </form>
  );
}

export default RoleForm;