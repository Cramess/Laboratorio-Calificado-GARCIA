import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { toast } from "react-toastify";

import API from "../api/axios";
import Loader from "../components/Loader";

function Register() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    email: "",
    password: "",
    confirmPassword: "",
    nombre: "",
    apellido: "",
    tienda_id: ""
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [passwordStrength, setPasswordStrength] = useState(0);
  const [nombreCompleto, setNombreCompleto] = useState("");

  const validatePassword = (pwd) => {
    let strength = 0;
    if (pwd.length >= 8) strength++;
    if (/[A-Z]/.test(pwd)) strength++;
    if (/[0-9]/.test(pwd)) strength++;
    if (/[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/.test(pwd)) strength++;
    return strength;
  };

  const getPasswordStrengthText = (strength) => {
    const texts = ["Muy débil", "Débil", "Regular", "Fuerte", "Muy fuerte"];
    const colors = ["text-red-600", "text-orange-600", "text-yellow-600", "text-lime-600", "text-green-600"];
    return { text: texts[strength], color: colors[strength] };
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));

    if (name === "password") {
      const strength = validatePassword(value);
      setPasswordStrength(strength);
    }
  };

  const validateForm = () => {
    if (!formData.email || !formData.password || !formData.confirmPassword || !formData.nombre || !formData.apellido || !formData.tienda_id) {
      toast.error("Completa todos los campos.");
      return false;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      toast.error("Email inválido.");
      return false;
    }

    if (passwordStrength < 3) {
      toast.error("La contraseña debe tener: mínimo 8 caracteres, mayúscula, número y carácter especial.");
      return false;
    }

    if (formData.password !== formData.confirmPassword) {
      toast.error("Las contraseñas no coinciden.");
      return false;
    }

    return true;
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!validateForm()) return;

    try {
      setIsSubmitting(true);
      const response = await API.post("/auth/register", {
        email: formData.email,
        password: formData.password,
        nombre_completo: `${formData.nombre} ${formData.apellido}`,
        apellido: formData.apellido,
        tienda_id: parseInt(formData.tienda_id)
      });

      if (response.data) {
        toast.success("Registro exitoso. Inicia sesión con tus credenciales.");
        navigate("/");
      }
    } catch (error) {
      const message = error?.response?.data?.message || "Error en el registro. Intenta de nuevo.";
      toast.error(message);
    } finally {
      setIsSubmitting(false);
    }
  };

  const strengthLevel = getPasswordStrengthText(passwordStrength);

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
            Crear cuenta
          </p>
          <h1 className="mt-4 text-3xl font-semibold tracking-tight text-slate-900 dark:text-white">
            Únete a TechStore
          </h1>
          <p className="mt-3 text-sm text-slate-600 dark:text-slate-400">
            Crea tu cuenta para acceder al panel administrativo.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="grid grid-cols-2 gap-4">
            <label className="block">
              <span className="mb-2 block text-sm font-medium text-slate-700 dark:text-slate-300">
                Nombre
              </span>
              <input
                type="text"
                name="nombre"
                value={formData.nombre}
                onChange={handleChange}
                className="input-field"
                placeholder="Juan"
                autoComplete="given-name"
              />
            </label>

            <label className="block">
              <span className="mb-2 block text-sm font-medium text-slate-700 dark:text-slate-300">
                Apellido
              </span>
              <input
                type="text"
                name="apellido"
                value={formData.apellido}
                onChange={handleChange}
                className="input-field"
                placeholder="García"
                autoComplete="family-name"
              />
            </label>
          </div>

          <label className="block">
            <span className="mb-2 block text-sm font-medium text-slate-700 dark:text-slate-300">
              Email
            </span>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              className="input-field"
              placeholder="usuario@techstore.com"
              autoComplete="email"
            />
          </label>

          <label className="block">
            <span className="mb-2 block text-sm font-medium text-slate-700 dark:text-slate-300">
              Tienda
            </span>
            <input
              type="number"
              name="tienda_id"
              value={formData.tienda_id}
              onChange={handleChange}
              className="input-field"
              placeholder="1"
              min="1"
            />
            <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">
              ID de la tienda asignada a tu cuenta.
            </p>
          </label>

          <label className="block">
            <span className="mb-2 block text-sm font-medium text-slate-700 dark:text-slate-300">
              Contraseña
            </span>
            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              className="input-field"
              placeholder="Contraseña segura"
              autoComplete="new-password"
            />
            {formData.password && (
              <div className="mt-3 space-y-2">
                <div className="flex gap-1">
                  {[...Array(4)].map((_, i) => (
                    <div
                      key={i}
                      className={`h-1 flex-1 rounded-full transition ${
                        i < passwordStrength ? "bg-lime-500" : "bg-slate-200 dark:bg-slate-700"
                      }`}
                    />
                  ))}
                </div>
                <p className={`text-xs font-medium ${strengthLevel.color}`}>
                  Fortaleza: {strengthLevel.text}
                </p>
                <ul className="mt-2 space-y-1 text-xs text-slate-600 dark:text-slate-400">
                  <li className={formData.password.length >= 8 ? "text-emerald-600 dark:text-emerald-400" : ""}>
                    ✓ Mínimo 8 caracteres
                  </li>
                  <li className={/[A-Z]/.test(formData.password) ? "text-emerald-600 dark:text-emerald-400" : ""}>
                    ✓ Una letra mayúscula
                  </li>
                  <li className={/[0-9]/.test(formData.password) ? "text-emerald-600 dark:text-emerald-400" : ""}>
                    ✓ Un número
                  </li>
                  <li
                    className={
                      /[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/.test(formData.password)
                        ? "text-emerald-600 dark:text-emerald-400"
                        : ""
                    }
                  >
                    ✓ Un carácter especial (!@#$%...)
                  </li>
                </ul>
              </div>
            )}
          </label>

          <label className="block">
            <span className="mb-2 block text-sm font-medium text-slate-700 dark:text-slate-300">
              Confirmar contraseña
            </span>
            <input
              type="password"
              name="confirmPassword"
              value={formData.confirmPassword}
              onChange={handleChange}
              className="input-field"
              placeholder="Confirma tu contraseña"
              autoComplete="new-password"
            />
          </label>

          <button type="submit" disabled={isSubmitting} className="btn-primary w-full">
            {isSubmitting ? <Loader label="Registrando..." /> : "Crear cuenta"}
          </button>
        </form>

        <div className="mt-6 border-t border-slate-200 pt-6 text-center dark:border-slate-700">
          <p className="text-sm text-slate-600 dark:text-slate-400">
            ¿Ya tienes cuenta?{" "}
            <Link to="/" className="font-semibold text-slate-900 hover:underline dark:text-white">
              Inicia sesión
            </Link>
          </p>
        </div>
      </motion.section>
    </div>
  );
}

export default Register;
