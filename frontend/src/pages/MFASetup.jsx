import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { toast } from "react-toastify";

import API from "../api/axios";
import { useAuth } from "../context/AuthContext";
import Loader from "../components/Loader";

function MFASetup() {
  const navigate = useNavigate();
  const { tempUserId, clearTempUserId } = useAuth();

  const [qrCodeUrl, setQrCodeUrl] = useState("");
  const [secret, setSecret] = useState("");
  const [verificationCode, setVerificationCode] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (!tempUserId) {
      navigate("/");
      return;
    }

    setupMFA();
  }, [tempUserId, navigate]);

  const setupMFA = async () => {
    try {
      const response = await API.get(`/auth/setup-mfa/${tempUserId}`);
     const { secret: mfaSecret, qrCode } = response.data;
     setSecret(mfaSecret);
     setQrCodeUrl(qrCode);

      setIsLoading(false);
    } catch (error) {
      toast.error("Error al configurar MFA. Inténtalo de nuevo.");
      navigate("/");
    }
  };

  const handleVerify = async (event) => {
    event.preventDefault();

    if (!verificationCode || verificationCode.length !== 6) {
      toast.error("Ingresa un código de 6 dígitos.");
      return;
    }

    try {
      setIsSubmitting(true);
      const response = await API.post("/auth/verify-mfa", {
        userId: tempUserId,
        token: verificationCode
      });

      if (response.data.token) {
        // MFA setup successful, login the user
        clearTempUserId();
        toast.success("MFA configurado correctamente. ¡Bienvenido!");
        navigate("/dashboard");
      }
    } catch (error) {
      const message = error?.response?.data?.message || "Código inválido. Inténtalo de nuevo.";
      toast.error(message);
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isLoading) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex min-h-screen items-center justify-center"
      >
        <Loader />
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex min-h-screen items-center justify-center px-4 py-12"
    >
      <div className="w-full max-w-md">
        <div className="card-panel rounded-3xl p-8 shadow-soft">
          <div className="mb-8 text-center">
            <h1 className="mb-2 text-2xl font-bold text-slate-900 dark:text-slate-100">
              Configurar Autenticación
            </h1>
            <p className="text-slate-600 dark:text-slate-400">
              Escanea el código QR con tu app de autenticación
            </p>
          </div>

          <div className="mb-6 flex justify-center">
            {qrCodeUrl && (
              <div className="rounded-xl bg-white p-4 shadow-lg dark:bg-slate-800">
                <img
                  src={qrCodeUrl}
                  alt="QR Code para Google Authenticator"
                  className="h-48 w-48"
                />
              </div>
            )}
          </div>

          <div className="mb-6 text-center">
            <p className="mb-2 text-sm text-slate-600 dark:text-slate-400">
              También puedes ingresar manualmente:
            </p>
            <code className="rounded bg-slate-100 px-2 py-1 text-xs dark:bg-slate-800">
              {secret}
            </code>
          </div>

          <form onSubmit={handleVerify} className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300">
                Código de verificación
              </label>
              <input
                type="text"
                value={verificationCode}
                onChange={(e) => setVerificationCode(e.target.value.replace(/\D/g, "").slice(0, 6))}
                className="input-field mt-1 block w-full text-center text-2xl tracking-widest"
                placeholder="000000"
                maxLength="6"
                required
              />
              <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                Ingresa el código de 6 dígitos de tu app
              </p>
            </div>

            <button
              type="submit"
              disabled={isSubmitting || verificationCode.length !== 6}
              className="btn-primary w-full disabled:opacity-50"
            >
              {isSubmitting ? "Verificando..." : "Verificar y Continuar"}
            </button>
          </form>

          <div className="mt-6 text-center">
            <button
              onClick={() => navigate("/")}
              className="text-sm text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200"
            >
              ← Volver al inicio
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export default MFASetup;