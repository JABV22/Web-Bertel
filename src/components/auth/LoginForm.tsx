"use client";

import { type FormEvent, useState } from "react";
import { createClient } from "@/lib/supabase/client";

export function LoginForm() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [recovering, setRecovering] = useState(false);
  const [notice, setNotice] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setNotice("");
    setIsSubmitting(true);

    try {
      if (recovering) {
        const { error } = await createClient().auth.resetPasswordForEmail(email.trim(), {
          redirectTo: new URL("/auth/confirmar", window.location.origin).href,
        });
        if (error && error.status && error.status >= 500) {
          setError("El servicio de recuperación no está disponible. Intenta más tarde.");
        } else if (error?.status === 429) {
          setError("Espera unos minutos antes de solicitar otro enlace.");
        } else {
          setNotice("Si el correo está registrado, recibirás un enlace. Ábrelo en este mismo navegador y revisa la carpeta de spam.");
        }
        setIsSubmitting(false);
        return;
      }
      const { error: authError } = await createClient().auth.signInWithPassword(
        {
          email: email.trim(),
          password,
        },
      );
      if (authError) {
        setError(authError.code === "invalid_credentials"
          ? "El correo o la contraseña no son correctos."
          : "No fue posible iniciar sesión. Intenta más tarde o contacta al administrador.");
        setIsSubmitting(false);
        return;
      }
      window.location.replace(window.location.href);
    } catch {
      setError("No fue posible conectar con el servicio de acceso.");
      setIsSubmitting(false);
    }
  }

  return (
    <form method="post" onSubmit={handleSubmit} aria-busy={isSubmitting}>
      <div className="campo">
        <label
          htmlFor="correo"
        >
          Correo electrónico
        </label>
        <input
          id="correo"
          name="correo"
          type="email"
          autoComplete="email"
          required
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          className="entrada"
        />
      </div>

      {!recovering && <div className="campo">
        <label
          htmlFor="clave"
        >
          Contraseña
        </label>
        <input
          id="clave"
          name="clave"
          type="password"
          autoComplete="current-password"
          required
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          className="entrada"
        />
      </div>}

      {notice && <p role="status" className="mb-4 text-sm">{notice}</p>}

      {error && (
        <p
          className="mb-4 rounded-lg bg-error/10 px-4 py-3 text-sm text-error"
          role="alert"
        >
          {error}
        </p>
      )}

      <button
        type="submit"
        disabled={isSubmitting}
        className="btn w-full"
      >
        {recovering ? (isSubmitting ? "Enviando..." : "Enviar enlace de recuperación") : (isSubmitting ? "Ingresando..." : "Ingresar")}
      </button>

      <button type="button" disabled={isSubmitting} className="mt-4 w-full underline"
        onClick={() => {
          setRecovering(!recovering);
          setError("");
          setNotice("");
          setPassword("");
        }}>
        {recovering ? "Volver al ingreso" : "¿Olvidaste tu contraseña?"}
      </button>

      <p className="ayuda mt-5 text-center">
        ¿Problemas para entrar? Contacta a tu coordinador académico.
      </p>
    </form>
  );
}
