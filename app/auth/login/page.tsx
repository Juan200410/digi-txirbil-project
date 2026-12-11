import { LoginForm } from "@/components/login-form";
import { Factory, ShieldCheck } from "lucide-react";

export default function Page() {
  return (
    <div className="grid min-h-svh w-full lg:grid-cols-[1fr_480px]">
      <div className="industrial-grid hidden items-end p-12 lg:flex">
        <div className="max-w-lg rounded-xl border bg-card/95 p-8 shadow-xl">
          <Factory className="mb-5 h-8 w-8 text-primary" />
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-primary">
            TXIRBIL Mecanizados
          </p>
          <h1 className="mt-3 text-4xl font-extrabold leading-tight">
            Control integral de la planta
          </h1>
          <div className="mt-6 flex items-center gap-3 text-sm text-muted-foreground">
            <ShieldCheck className="h-5 w-5 text-primary" />
            Acceso seguro según el perfil del usuario
          </div>
        </div>
      </div>
      <div className="flex items-center justify-center bg-card p-6 md:p-10">
        <LoginForm />
      </div>
    </div>
  );
}
