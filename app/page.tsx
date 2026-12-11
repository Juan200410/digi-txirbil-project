import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import Link from "next/link";
import { ArrowRight, BarChart3, Factory, ShieldCheck } from "lucide-react";

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col">
      <SiteHeader />
      <section className="industrial-grid flex-1">
        <div className="mx-auto grid min-h-[560px] w-full max-w-6xl items-center gap-10 px-5 py-16 md:grid-cols-[1.15fr_0.85fr] md:px-8">
          <div className="flex flex-col gap-7">
            <div className="flex items-center gap-3 text-xs font-bold uppercase tracking-[0.18em] text-primary">
              <span className="h-px w-8 bg-primary" />
              Mecanizado de precisión desde 1994
            </div>
            <h1 className="max-w-3xl text-4xl font-extrabold leading-[1.08] text-foreground sm:text-5xl lg:text-6xl">
              Producción bajo control.
              <span className="block text-primary">Decisiones con datos.</span>
            </h1>
            <p className="max-w-2xl text-base leading-7 text-muted-foreground sm:text-lg">
              Plataforma empresarial para controlar fabricación, calidad y
              mantenimiento de TXIRBIL Mecanizados en tiempo real.
            </p>
            <div className="flex flex-col gap-3 sm:flex-row">
              <Link
                href="/protected"
                className="inline-flex h-12 items-center justify-center gap-2 rounded-lg bg-primary px-6 text-sm font-bold text-primary-foreground shadow-sm transition hover:brightness-110"
              >
                Acceder al panel
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/auth/login"
                className="inline-flex h-12 items-center justify-center rounded-lg border bg-card px-6 text-sm font-bold transition hover:bg-secondary"
              >
                Iniciar sesión
              </Link>
            </div>
          </div>

          <div className="industrial-shadow rounded-xl border bg-card p-5 sm:p-7">
            <div className="mb-6 flex items-center justify-between">
              <div>
                <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground">
                  Estado de planta
                </p>
                <p className="mt-1 text-lg font-bold">Resumen operativo</p>
              </div>
              <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-primary/10 text-primary">
                <Factory className="h-5 w-5" />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3">
              {[
                { label: "Producción", value: "En curso", Icon: BarChart3 },
                { label: "Calidad", value: "ISO 9001", Icon: ShieldCheck },
              ].map(({ label, value, Icon }) => (
                <div key={label} className="rounded-lg border bg-background p-4">
                  <Icon className="mb-4 h-5 w-5 text-primary" />
                  <p className="text-xs text-muted-foreground">{label}</p>
                  <p className="mt-1 font-bold">{value}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
      <SiteFooter />
    </main>
  );
}
