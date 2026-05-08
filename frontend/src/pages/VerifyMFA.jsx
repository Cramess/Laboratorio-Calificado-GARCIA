import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { toast } from "react-toastify";

import API from "../api/axios";
import { useAuth } from "../context/AuthContext";
import Loader from "../components/Loader";

function VerifyMFA() {
  const navigate = useNavigate();
  const { login, clearTempUserId, tempUserId } = useAuth();
  const [token, setToken] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const decodeJwtPayload = (jwtToken) => {
    try {
      const payloadBase64 = jwtToken.split(".")[1];
      if (!payloadBase64) return null;
      const normalized = payloadBase64.replace(/-/g, "+").replace(/_/g, "/");
      const padded = normalized.padEnd(Math.ceil(normalized.length / 4) * 4, "=");
      return JSON.parse(window.atob(padded));
    } catch (error) {
      return null;
    }
  };

  useEffect(() => {
    if (!tempUserId) {
      navigate("/", { replace: true });
    }
  }, [navigate, tempUserId]);

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!token) {
      toast.error("Ingresa el código MFA para continuar.");
      return;
    }

    try {
      setIsSubmitting(true);
      const response = await API.post("/auth/verify-mfa", {
        userId: tempUserId,
        token
      });

      if (response.data?.token) {
        const payload = decodeJwtPayload(response.data.token);
        const userRole = payload?.role || "";
        const userStoreId = payload?.tienda_id || "";
        login({ token: response.data.token, userEmail: "", userRole, userStoreId });
        clearTempUserId();
        toast.success("MFA verificado correctamente");
        navigate("/dashboard");
      }
    } catch (error) {
      toast.error("Código MFA inválido. Intenta de nuevo.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="mx-auto max-w-md px-4 py-12 sm:px-6">
      <motion.section
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="card-panel"
      >
        <div className="mb-8">
          <p className="text-sm uppercase tracking-[0.24em] text-slate-500 dark:text-slate-400">
            Verificación MFA
          </p>
          <h1 className="mt-4 text-3xl font-semibold tracking-tight text-slate-900 dark:text-white">
            Autoriza tu ingreso
          </h1>
          <p className="mt-3 text-sm text-slate-600 dark:text-slate-400">
            Introduce el código generado por tu aplicación de autenticación.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <label className="block">
            <span className="mb-2 block text-sm font-medium text-slate-700 dark:text-slate-300">
              Código MFA
            </span>
            <input
              type="text"
              value={token}
              onChange={(e) => setToken(e.target.value)}
              className="input-field"
              placeholder="123456"
              inputMode="numeric"
            />
          </label>

          <button type="submit" disabled={isSubmitting} className="btn-primary w-full">
            {isSubmitting ? <Loader label="Verificando..." /> : "Verificar código"}
          </button>
        </form>
      </motion.section>
    </div>
  );
}

export default VerifyMFA;
