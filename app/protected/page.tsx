import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { InfoIcon } from "lucide-react";

// PANEL PROVISIONAL – aquí irá el panel de control (Sprint 4).
export default async function ProtectedPage() {
  const supabase = await createClient();
  const { data, error } = await supabase.auth.getClaims();
  if (error || !data?.claims) {
    redirect("/auth/login");
  }

  return (
    <div className="flex flex-col gap-6 py-8">
      <div className="flex items-center gap-3 rounded-lg border border-primary/20 bg-primary/5 px-4 py-3 text-sm text-foreground">
        <InfoIcon className="h-4 w-4 shrink-0 text-primary" strokeWidth={2} />
        Acceso autenticado · La información mostrada depende de su perfil.
      </div>
      <div className="industrial-shadow rounded-xl border bg-card p-6 sm:p-8">
        <p className="mb-2 text-xs font-bold uppercase tracking-[0.16em] text-primary">
          Gestión operativa
        </p>
        <h1 className="mb-3 text-3xl font-extrabold">Panel de planta</h1>
        <p className="text-sm leading-6 text-muted-foreground">
          Sesión iniciada como{" "}
          <strong className="text-foreground">
            {String(data.claims.email ?? "")}
          </strong>
          .
        </p>
        <div className="mt-7 border-t pt-6">
          <p className="text-sm text-muted-foreground">
            El panel analítico se encontrará disponible en las siguientes fases del proyecto.
          </p>
        </div>
      </div>
    </div>
  );
}
