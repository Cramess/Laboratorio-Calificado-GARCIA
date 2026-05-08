import React from "react";
import { Link } from "react-router-dom";

function Unauthorized() {
  return (
    <section className="card-panel mx-auto max-w-2xl text-center">
      <p className="text-sm uppercase tracking-[0.24em] text-slate-500 dark:text-slate-400">
        Acceso restringido
      </p>
      <h1 className="mt-3 text-3xl font-semibold text-slate-900 dark:text-white">
        No tienes autorizacion para ver esta seccion
      </h1>
      <p className="mt-3 text-sm text-slate-600 dark:text-slate-400">
        Tu rol actual no cuenta con permisos para esta vista. Si crees que es un error, solicita acceso al administrador del sistema.
      </p>
      <div className="mt-6">
        <Link to="/dashboard" className="btn-secondary inline-flex">
          Volver al dashboard
        </Link>
      </div>
    </section>
  );
}

export default Unauthorized;
