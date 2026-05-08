import React, { useState } from "react";
import { toast } from "react-toastify";
import API from "../api/axios";

function ProductForm({ product, userRole, userStoreId, onSuccess, onCancel }) {
  const [formData, setFormData] = useState({
    nombre: product?.nombre || "",
    descripcion: product?.descripcion || "",
    precio: product?.precio || "",
    stock: product?.stock || 0,
    categoria: product?.categoria || "",
    tienda_id: product?.tienda_id || userStoreId || "",
    es_premium: product?.es_premium || false
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === "checkbox" ? checked : type === "number" ? Number(value) : value
    });
  };

  const validateForm = () => {
    if (!product && userRole === "Empleado") {
      toast.error("Los empleados no tienen permiso para crear productos");
      return false;
    }

    if (!formData.nombre.trim()) {
      toast.error("El nombre del producto es obligatorio");
      return false;
    }

    if (!formData.precio || formData.precio <= 0) {
      toast.error("El precio debe ser mayor a 0");
      return false;
    }

    if (formData.stock < 0) {
      toast.error("El stock no puede ser negativo");
      return false;
    }

    if (!formData.tienda_id) {
      toast.error("La tienda es obligatoria");
      return false;
    }

    if ((userRole === "Gerente" || userRole === "Empleado") && String(formData.tienda_id) !== String(userStoreId)) {
      toast.error("Solo puedes operar en tu tienda asignada");
      return false;
    }

    // Validaciones ABAC para CREATE
    if (!product) {
      if (userRole === "Empleado" && formData.es_premium) {
        toast.error("Los empleados no pueden crear productos premium");
        return false;
      }
    }

    // Validaciones ABAC para UPDATE
    if (product) {
      if (userRole === "Gerente" && formData.categoria !== product.categoria) {
        toast.error("Los gerentes no pueden modificar la categoría");
        return false;
      }

      if (userRole === "Empleado") return true;
    }

    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) return;

    try {
      setIsSubmitting(true);

      if (product) {
        let payload = formData;

        if (userRole === "Empleado") {
          payload = { stock: formData.stock };
        } else if (userRole === "Gerente") {
          const { categoria, tienda_id, ...allowedPayload } = formData;
          payload = allowedPayload;
        }

        await API.put(`/products/${product.id}`, payload);
        toast.success("Producto actualizado correctamente");
      } else {
        await API.post("/products", formData);
        toast.success("Producto creado correctamente");
      }

      onSuccess();
    } catch (error) {
      const message = error?.response?.data?.message || "Error al guardar el producto";
      toast.error(message);
    } finally {
      setIsSubmitting(false);
    }
  };

  // Determinar campos editables según rol
  const isEmployeeEditing = userRole === "Empleado" && Boolean(product);
  const canEditCategory = userRole === "Administrador" || (userRole === "Gerente" && !product);
  const canEditPremium = userRole === "Administrador" || (userRole === "Gerente" && !product);
  const canEditMainFields = userRole === "Administrador" || userRole === "Gerente" || !product;
  const canEditStoreId = userRole === "Administrador";

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
            Nombre del Producto
          </label>
          <input
            type="text"
            name="nombre"
            value={formData.nombre}
            onChange={handleChange}
            className="input-field w-full"
            disabled={!canEditMainFields}
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
            Precio
          </label>
          <input
            type="number"
            name="precio"
            value={formData.precio}
            onChange={handleChange}
            className="input-field w-full"
            step="0.01"
            min="0"
            disabled={!canEditMainFields}
            required
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
            Stock
          </label>
          <input
            type="number"
            name="stock"
            value={formData.stock}
            onChange={handleChange}
            className="input-field w-full"
            min="0"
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
            disabled={!canEditStoreId}
            required
          />
          {!canEditStoreId && (
            <p className="text-xs text-slate-500 mt-1">
              Esta tienda viene de tu sesion y no se puede cambiar.
            </p>
          )}
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
          Categoría
        </label>
        <input
          type="text"
          name="categoria"
          value={formData.categoria}
          onChange={handleChange}
          className="input-field w-full"
          disabled={!canEditCategory}
        />
        {!canEditCategory && (
          <p className="text-xs text-slate-500 mt-1">
            Solo administradores y gerentes (al crear) pueden modificar la categoria
          </p>
        )}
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
            disabled={!canEditMainFields}
        />
      </div>

      <div>
        <label className="flex items-center">
          <input
            type="checkbox"
            name="es_premium"
            checked={formData.es_premium}
            onChange={handleChange}
            className="mr-2"
            disabled={!canEditPremium}
          />
          <span className="text-sm font-medium text-slate-700 dark:text-slate-300">
            Producto Premium
          </span>
        </label>
        {!canEditPremium && (
          <p className="text-xs text-slate-500 mt-1">
            Solo administradores y gerentes (al crear) pueden marcar premium
          </p>
        )}
      </div>

      {isEmployeeEditing && (
        <p className="text-xs text-slate-500 dark:text-slate-400">
          Como empleado solo puedes actualizar el stock. Los demas campos son de solo lectura.
        </p>
      )}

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
          {isSubmitting ? "Guardando..." : product ? "Actualizar Producto" : "Crear Producto"}
        </button>
      </div>
    </form>
  );
}
export default ProductForm;