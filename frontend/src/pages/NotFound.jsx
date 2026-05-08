import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

function NotFound() {
  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="rounded-[28px] border border-slate-200 bg-white/80 p-10 shadow-[0_30px_90px_rgba(15,23,42,0.08)] backdrop-blur-xl dark:border-slate-800 dark:bg-slate-950/80"
    >
      <div className="max-w-xl text-center">
        <p className="text-sm uppercase tracking-[0.24em] text-slate-500 dark:text-slate-400">404</p>
        <h1 className="mt-6 text-4xl font-semibold tracking-tight text-slate-900 dark:text-white">Página no encontrada</h1>
        <p className="mt-4 text-sm text-slate-600 dark:text-slate-300">
          Lo sentimos, no se encontró la ruta solicitada. Regresa al panel principal y continúa gestionando tu tienda.
        </p>
        <Link
          to="/dashboard"
          className="mt-8 inline-flex rounded-full bg-slate-900 px-6 py-3 text-sm font-semibold text-white transition hover:bg-slate-700 dark:bg-slate-100 dark:text-slate-950 dark:hover:bg-slate-200"
        >
          Volver al dashboard
        </Link>
      </div>
    </motion.section>
  );
}

export default NotFound;
