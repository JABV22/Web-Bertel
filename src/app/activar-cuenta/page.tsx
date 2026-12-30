import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { ActivationForm } from "./ActivationForm";

export const metadata = { title: "Activar cuenta", robots: { index: false, follow: false } };

export default async function ActivationPage({ searchParams }: { searchParams: Promise<{ error?: string; modo?: string }> }) {
  const { error, modo } = await searchParams;
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  return (
    <main className="mx-auto max-w-xl px-6 py-12">
      <h1 className="mb-6">{modo === "recuperar" ? "Restablecer contraseña" : "Activar cuenta"}</h1>
      {user && !error ? <ActivationForm /> : (
        <>
          <p>{modo === "recuperar" ? "El enlace ha caducado o no es válido. Solicita otro desde el ingreso." : "La invitación no está disponible. Abre el enlace recibido por correo o contacta al administrador."}</p>
          <Link className="btn mt-5" href="/ingreso">Volver al ingreso</Link>
        </>
      )}
    </main>
  );
}
