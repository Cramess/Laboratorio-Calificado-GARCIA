import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { toast } from "react-toastify";

import API from "../api/axios";
import { useAuth } from "../context/AuthContext";
import Loader from "../components/Loader";

function Login() {
  const navigate = useNavigate();
  const { login, saveTempUserId } = useAuth();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!email || !password) {
      toast.error("Completa todos los campos antes de continuar.");
      return;
    }

    try {
      setIsSubmitting(true);
      const response = await API.post("/auth/login", {
        email,
        password
      });

      // Backend always requires MFA, so check for userId in response
      if (response.data.userId) {
        saveTempUserId(response.data.userId);

        if (response.data.setupRequired) {
          toast.info("Configura tu autenticación de dos factores.");
          navigate("/setup-mfa");
        } else {
          toast.info("Ingresa tu código MFA para continuar.");
          navigate("/verify-mfa");
        }
      } else {
        // This shouldn't happen with current backend, but keeping for compatibility
        login({ token: response.data.token, userEmail: email });
        toast.success("Bienvenido de nuevo");
        navigate("/dashboard");
      }
    } catch (error) {
      const message =
        error?.response?.data?.message ||
        "Error de inicio de sesión. Verifica tus credenciales.";
      toast.error(message);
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
              Acceso seguro
            </p>
            <h1 className="mt-4 text-3xl font-semibold tracking-tight text-slate-900 dark:text-white">
              Inicia sesión en TechStore
            </h1>
            <p className="mt-3 text-sm text-slate-600 dark:text-slate-400">
              Accede al panel administrativo con tus credenciales de usuario.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <label className="block">
              <span className="mb-2 block text-sm font-medium text-slate-700 dark:text-slate-300">
                Email
              </span>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="input-field"
                placeholder="usuario@techstore.com"
                autoComplete="username"
              />
            </label>

            <label className="block">
              <span className="mb-2 block text-sm font-medium text-slate-700 dark:text-slate-300">
                Contraseña
              </span>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="input-field"
                placeholder="Contraseña segura"
                autoComplete="current-password"
              />
            </label>

            <button type="submit" disabled={isSubmitting} className="btn-primary w-full">
              {isSubmitting ? <Loader label="Iniciando sesión..." /> : "Iniciar sesión"}
            </button>
          </form>

          <div className="mt-6 border-t border-slate-200 pt-6 dark:border-slate-700">
            <p className="text-sm text-slate-600 dark:text-slate-400">
              ¿No tienes cuenta?{" "}
              <Link to="/register" className="font-semibold text-slate-900 hover:underline dark:text-white">
                Regístrate aquí
              </Link>
            </p>
          </div>
      </motion.section>
    </div>
  );
}

export default Login;
