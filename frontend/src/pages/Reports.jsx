import React, { useState } from "react";
import { motion } from "framer-motion";
import { toast } from "react-toastify";

import API from "../api/axios";

function escapeCsvCell(value) {
  if (value === null || value === undefined) return "";
  const s = String(value);
  if (/[",\n\r]/.test(s)) {
    return `"${s.replace(/"/g, '""')}"`;
  }
  return s;
}

function buildCsv(headers, rows) {
  const lines = [headers.map(escapeCsvCell).join(",")];
  for (const row of rows) {
    lines.push(headers.map((key) => escapeCsvCell(row[key])).join(","));
  }
  return "\ufeff" + lines.join("\r\n");
}

function downloadTextFile(filename, content, mime) {
  const blob = new Blob([content], { type: mime });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}

function Reports() {
  const [isLoading, setIsLoading] = useState(false);

  const loadDatasets = async () => {
    const [productsRes, usersRes, rolesRes] = await Promise.all([
      API.get("/products"),
      API.get("/users"),
      API.get("/roles")
    ]);

    const products = Array.isArray(productsRes.data) ? productsRes.data : [];
    const usersRaw = Array.isArray(usersRes.data) ? usersRes.data : [];
    const roles = Array.isArray(rolesRes.data) ? rolesRes.data : [];

    const users = usersRaw.map((u) => ({
      id: u.id,
      email: u.email,
      nombre_completo: u.nombre_completo ?? `${u.nombre ?? ""} ${u.apellido ?? ""}`.trim(),
      tienda_id: u.tienda_id,
      role: u.role,
      activo: u.activo ?? ""
    }));

    return { products, users, roles };
  };

  const handleExportProducts = async () => {
    setIsLoading(true);
    try {
      const { products } = await loadDatasets();
      const headers = ["id", "nombre", "precio", "stock", "categoria", "tienda_id", "es_premium", "descripcion"];
      const rows = products.map((p) => ({
        id: p.id,
        nombre: p.nombre,
        precio: p.precio,
        stock: p.stock ?? 0,
        categoria: p.categoria ?? "",
        tienda_id: p.tienda_id ?? "",
        es_premium: p.es_premium ?? "",
        descripcion: p.descripcion ?? ""
      }));
      downloadTextFile("reporte-productos.csv", buildCsv(headers, rows), "text/csv;charset=utf-8;");
      toast.success("Reporte de productos descargado");
    } catch (error) {
      console.error(error);
      toast.error("No se pudo generar el reporte de productos");
    } finally {
      setIsLoading(false);
    }
  };

  const handleExportUsers = async () => {
    setIsLoading(true);
    try {
      const { users } = await loadDatasets();
      const headers = ["id", "email", "nombre_completo", "tienda_id", "role", "activo"];
      downloadTextFile("reporte-usuarios.csv", buildCsv(headers, users), "text/csv;charset=utf-8;");
      toast.success("Reporte de usuarios descargado");
    } catch (error) {
      console.error(error);
      toast.error("No se pudo generar el reporte de usuarios");
    } finally {
      setIsLoading(false);
    }
  };

  const handleExportRoles = async () => {
    setIsLoading(true);
    try {
      const { roles } = await loadDatasets();
      const headers = ["id", "nombre", "descripcion"];
      const rows = roles.map((r) => ({
        id: r.id,
        nombre: r.nombre,
        descripcion: r.descripcion ?? ""
      }));
      downloadTextFile("reporte-roles.csv", buildCsv(headers, rows), "text/csv;charset=utf-8;");
      toast.success("Reporte de roles descargado");
    } catch (error) {
      console.error(error);
      toast.error("No se pudo generar el reporte de roles");
    } finally {
      setIsLoading(false);
    }
  };

  const handleExportAll = async () => {
    setIsLoading(true);
    try {
      const { products, users, roles } = await loadDatasets();
      const payload = {
        generado_en: new Date().toISOString(),
        productos: products.map((p) => ({
          id: p.id,
          nombre: p.nombre,
          precio: p.precio,
          stock: p.stock ?? 0,
          categoria: p.categoria ?? "",
          tienda_id: p.tienda_id ?? "",
          es_premium: p.es_premium ?? "",
          descripcion: p.descripcion ?? ""
        })),
        usuarios: users,
        roles: roles.map((r) => ({ id: r.id, nombre: r.nombre, descripcion: r.descripcion ?? "" }))
      };
      downloadTextFile("reporte-completo.json", JSON.stringify(payload, null, 2), "application/json;charset=utf-8;");
      toast.success("Reporte completo descargado (JSON)");
    } catch (error) {
      console.error(error);
      toast.error("No se pudo generar el reporte completo");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="card-panel"
      >
        <p className="text-sm uppercase tracking-[0.24em] text-slate-500 dark:text-slate-400">Reportes</p>
        <h1 className="mt-3 text-3xl font-semibold text-slate-900 dark:text-white">Generación de reportes</h1>
        <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
          Descarga archivos CSV (y un informe completo en JSON) con datos del sistema. Solo lectura: no modifican información.
        </p>
      </motion.section>

      <motion.section
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.05 }}
        className="card-panel"
      >
        <h2 className="mb-4 text-lg font-semibold text-slate-900 dark:text-white">Exportaciones</h2>
        <div className="flex flex-wrap gap-3">
          <button type="button" className="btn-secondary" disabled={isLoading} onClick={handleExportProducts}>
            Productos (.csv)
          </button>
          <button type="button" className="btn-secondary" disabled={isLoading} onClick={handleExportUsers}>
            Usuarios (.csv)
          </button>
          <button type="button" className="btn-secondary" disabled={isLoading} onClick={handleExportRoles}>
            Roles (.csv)
          </button>
          <button type="button" className="btn-primary" disabled={isLoading} onClick={handleExportAll}>
            Informe completo (.json)
          </button>
        </div>
        {isLoading && <p className="mt-4 text-sm text-slate-500 dark:text-slate-400">Preparando datos...</p>}
      </motion.section>
    </div>
  );
}

export default Reports;
