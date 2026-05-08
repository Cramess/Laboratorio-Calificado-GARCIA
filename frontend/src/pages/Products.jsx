import React, { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import Swal from "sweetalert2";
import { toast } from "react-toastify";

import API from "../api/axios";
import Loader from "../components/Loader";
import ProductForm from "../components/ProductForm";
import { useAuth } from "../context/AuthContext";

const PAGE_SIZE = 8;

function Products() {
  const { userRole, userStoreId } = useAuth();
  const [products, setProducts] = useState([]);
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(1);
  const [isLoading, setIsLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);

  useEffect(() => {
    const loadProducts = async () => {
      try {
        const response = await API.get("/products");
        setProducts(Array.isArray(response.data) ? response.data : []);
      } catch (error) {
        console.error(error);
        toast.error("No se pudieron cargar los productos.");
      } finally {
        setIsLoading(false);
      }
    };

    loadProducts();
  }, []);

  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const normalizedQuery = query.toLowerCase();
      return (
        product.nombre?.toLowerCase().includes(normalizedQuery) ||
        product.descripcion?.toLowerCase().includes(normalizedQuery) ||
        product.categoria?.toLowerCase().includes(normalizedQuery) ||
        String(product.precio).includes(normalizedQuery)
      );
    });
  }, [products, query]);

  const pageCount = Math.max(1, Math.ceil(filteredProducts.length / PAGE_SIZE));
  const currentItems = filteredProducts.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  const handleDelete = async (product) => {
    // Validaciones ABAC para DELETE
    if (userRole === "Auditor") {
      toast.error("Los auditores no pueden eliminar productos");
      return;
    }

    if (userRole === "Empleado") {
      toast.error("Los empleados no pueden eliminar productos");
      return;
    }

    if (userRole === "Gerente" && product.es_premium) {
      toast.error("Los gerentes no pueden eliminar productos premium");
      return;
    }

    const result = await Swal.fire({
      title: `Eliminar ${product.nombre}`,
      text: "Esta acción no se puede deshacer.",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Eliminar",
      cancelButtonText: "Cancelar"
    });

    if (result.isConfirmed) {
      try {
        await API.delete(`/products/${product.id}`);
        setProducts((prev) => prev.filter((item) => item.id !== product.id));
        toast.success("Producto eliminado correctamente.");
      } catch (error) {
        console.error(error);
        toast.error("No se pudo eliminar el producto.");
      }
    }
  };

  const handleCreateProduct = () => {
    // Validaciones ABAC para CREATE
    if (userRole === "Auditor") {
      toast.error("Los auditores no pueden crear productos");
      return;
    }
    setEditingProduct(null);
    setShowForm(true);
  };

  const handleEditProduct = (product) => {
    // Validaciones ABAC para UPDATE
    if (userRole === "Auditor") {
      toast.error("Los auditores no pueden modificar productos");
      return;
    }

    setEditingProduct(product);
    setShowForm(true);
  };

  const handleFormSuccess = async () => {
    setShowForm(false);
    setEditingProduct(null);
    // Recargar productos
    try {
      const response = await API.get("/products");
      setProducts(Array.isArray(response.data) ? response.data : []);
    } catch (error) {
      console.error(error);
      toast.error("Error al recargar productos");
    }
  };

  const handleFormCancel = () => {
    setShowForm(false);
    setEditingProduct(null);
  };

  // Función para determinar si se puede editar un producto
  const canEditProduct = (product) => {
    if (userRole === "Administrador") return true;
    if (userRole === "Auditor") return false;
    return true;
  };

  // Función para determinar si se puede eliminar un producto
  const canDeleteProduct = (product) => {
    if (userRole === "Administrador") return true;
    if (userRole === "Auditor") return false;
    if (userRole === "Empleado") return false;
    if (userRole === "Gerente" && product.es_premium) return false;
    return true;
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
            <p className="text-sm uppercase tracking-[0.24em] text-slate-500 dark:text-slate-400">Productos</p>
            <h1 className="mt-3 text-3xl font-semibold text-slate-900 dark:text-white">Gestión de inventario</h1>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
              Busca, filtra y administra tus productos con vistas limpias y modernas.
            </p>
            {userStoreId && (
              <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">
                Trabajando en tienda: {userStoreId}
              </p>
            )}
          </div>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <div className="relative w-full sm:w-[340px]">
              <input
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setPage(1);
                }}
                placeholder="Buscar por nombre, categoría o precio"
                className="input-field w-full"
              />
            </div>
            {(userRole === "Administrador" || userRole === "Gerente") && (
              <button
                onClick={handleCreateProduct}
                className="btn-primary whitespace-nowrap"
              >
                Crear Producto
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
              {editingProduct ? "Editar Producto" : "Crear Nuevo Producto"}
            </h2>
          </div>
          <ProductForm
            product={editingProduct}
            userRole={userRole}
            userStoreId={userStoreId}
            onSuccess={handleFormSuccess}
            onCancel={handleFormCancel}
          />
        </motion.section>
      )}

      <div className="card-panel">
        {isLoading ? (
          <div className="flex items-center justify-center py-12">
            <Loader label="Cargando productos..." />
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="min-w-full border-collapse text-left text-sm text-slate-700 dark:text-slate-300">
              <thead>
                <tr>
                  <th className="border-b border-slate-200 px-4 py-3 font-medium dark:border-slate-700">Nombre</th>
                  <th className="border-b border-slate-200 px-4 py-3 font-medium dark:border-slate-700">Precio</th>
                  <th className="border-b border-slate-200 px-4 py-3 font-medium dark:border-slate-700">Stock</th>
                  <th className="border-b border-slate-200 px-4 py-3 font-medium dark:border-slate-700">Categoría</th>
                  <th className="border-b border-slate-200 px-4 py-3 font-medium dark:border-slate-700">Descripción</th>
                  <th className="border-b border-slate-200 px-4 py-3 font-medium dark:border-slate-700">Acciones</th>
                </tr>
              </thead>
              <tbody>
                {currentItems.map((product) => (
                  <tr key={product.id} className="hover:bg-slate-50 dark:hover:bg-slate-900">
                    <td className="border-b border-slate-200 px-4 py-4 dark:border-slate-700">{product.nombre}</td>
                    <td className="border-b border-slate-200 px-4 py-4 dark:border-slate-700">${product.precio?.toFixed(2) ?? "0.00"}</td>
                    <td className="border-b border-slate-200 px-4 py-4 dark:border-slate-700">{product.stock ?? 0}</td>
                    <td className="border-b border-slate-200 px-4 py-4 dark:border-slate-700">{product.categoria || "-"}</td>
                    <td className="border-b border-slate-200 px-4 py-4 dark:border-slate-700 text-slate-500 dark:text-slate-400">
                      {product.descripcion ? `${product.descripcion.substring(0, 60)}...` : "Sin descripción"}
                    </td>
                    <td className="border-b border-slate-200 px-4 py-4 dark:border-slate-700">
                      <div className="flex gap-2">
                        {canEditProduct(product) && (
                          <button
                            type="button"
                            onClick={() => handleEditProduct(product)}
                            className="btn-secondary text-xs"
                          >
                            Editar
                          </button>
                        )}
                        {canDeleteProduct(product) && (
                          <button
                            type="button"
                            onClick={() => handleDelete(product)}
                            className="btn-secondary text-xs"
                          >
                            Eliminar
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {!isLoading && filteredProducts.length === 0 && (
          <div className="py-12 text-center text-slate-500 dark:text-slate-400">
            No se encontraron productos para esta búsqueda.
          </div>
        )}

        {!isLoading && filteredProducts.length > 0 && (
          <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-sm text-slate-500 dark:text-slate-400">
              Mostrando {currentItems.length} de {filteredProducts.length} productos.
            </p>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setPage((current) => Math.max(1, current - 1))}
                disabled={page === 1}
                className="btn-secondary"
              >
                Anterior
              </button>
              <span className="text-sm text-slate-600 dark:text-slate-300">
                Página {page} / {pageCount}
              </span>
              <button
                type="button"
                onClick={() => setPage((current) => Math.min(pageCount, current + 1))}
                disabled={page === pageCount}
                className="btn-secondary"
              >
                Siguiente
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default Products;
