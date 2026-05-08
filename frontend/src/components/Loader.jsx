import React from "react";

function Loader({ label = "Cargando..." }) {
  return (
    <div className="inline-flex items-center gap-2 text-sm font-medium">
      <span className="h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent" />
      <span>{label}</span>
    </div>
  );
}

export default Loader;
