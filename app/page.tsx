import { Footer } from "@/components/Footer";
import { Logo } from "@/components/Logo";
import Link from "next/link";
import {
  ArrowRight,
  Cog,
  Gauge,
  Plane,
  Ruler,
  Settings2,
  Factory,
  Zap,
  ShieldCheck,
  Wrench,
  Gem,
} from "lucide-react";

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col">
      <header className="sticky top-0 z-40 border-b bg-background/95 backdrop-blur">
        <nav className="mx-auto flex h-20 w-full max-w-6xl items-center justify-between px-5 md:px-8">
          <Logo />
          <Link
            href="/auth/login"
            className="inline-flex h-11 items-center justify-center gap-2 rounded-md bg-primary px-5 text-sm font-bold text-primary-foreground shadow-sm transition hover:brightness-110"
          >
            Acceso a planta
            <ArrowRight className="h-4 w-4" />
          </Link>
        </nav>
      </header>

      <section className="industrial-grid border-b">
        <div className="mx-auto grid min-h-[620px] w-full max-w-6xl items-center gap-12 px-5 py-16 md:px-8 lg:grid-cols-[1.12fr_0.88fr]">
          <div>
            <p className="mb-6 flex items-center gap-3 text-xs font-black uppercase tracking-[0.22em] text-primary">
              <span className="h-px w-10 bg-primary" />
              Mecanizado de precisión desde 1994
            </p>
            <h1 className="max-w-3xl text-4xl font-black leading-[1.04] tracking-tight sm:text-5xl lg:text-7xl">
              Ingeniería que convierte
              <span className="block text-primary">cada plano en precisión.</span>
            </h1>
            <p className="mt-7 max-w-2xl text-base leading-7 text-muted-foreground sm:text-lg">
              Fabricamos piezas industriales críticas mediante procesos CNC
              controlados, trazabilidad completa y un compromiso permanente con
              la calidad.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/auth/login"
                className="inline-flex h-12 items-center justify-center gap-2 rounded-md bg-primary px-6 text-sm font-bold text-primary-foreground"
              >
                Acceso a planta
                <ArrowRight className="h-4 w-4" />
              </Link>
              <a
                href="#sectores"
                className="inline-flex h-12 items-center justify-center rounded-md border bg-card px-6 text-sm font-bold"
              >
                Conocer capacidades
              </a>
            </div>
          </div>

          <div className="industrial-shadow relative rounded-xl border bg-card p-6 sm:p-8">
            <div className="absolute right-6 top-6 h-16 w-16 rounded-full border border-primary/20" />
            <div className="flex h-14 w-14 items-center justify-center rounded-lg bg-primary text-primary-foreground">
              <Factory className="h-7 w-7" />
            </div>
            <p className="mt-8 text-xs font-black uppercase tracking-[0.18em] text-muted-foreground">
              Producción industrial
            </p>
            <p className="mt-3 max-w-sm text-2xl font-black leading-snug">
              Más de 30 años fabricando componentes a plano
            </p>
            <div className="mt-8 grid grid-cols-2 gap-3">
              <div className="rounded-lg border bg-background p-4">
                <Ruler className="h-5 w-5 text-primary" />
                <p className="mt-4 text-xs text-muted-foreground">Control dimensional</p>
                <p className="mt-1 font-bold">Trazable</p>
              </div>
              <div className="rounded-lg border bg-background p-4">
                <ShieldCheck className="h-5 w-5 text-primary" />
                <p className="mt-4 text-xs text-muted-foreground">Sistema de calidad</p>
                <p className="mt-1 font-bold">ISO 9001</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-b bg-card">
        <div className="mx-auto grid w-full max-w-6xl gap-10 px-5 py-20 md:grid-cols-[0.7fr_1.3fr] md:px-8">
          <p className="text-xs font-black uppercase tracking-[0.22em] text-primary">
            Quiénes somos
          </p>
          <div>
            <h2 className="text-3xl font-black tracking-tight sm:text-4xl">
              Conocimiento industrial al servicio de cada pieza
            </h2>
            <p className="mt-6 max-w-3xl text-base leading-8 text-muted-foreground">
              TXIRBIL Mecanizados es una empresa familiar fundada en 1994,
              especializada en mecanizado de precisión por subcontratación.
              Trabajamos con una filosofía cercana, ágil y exigente, combinando
              experiencia de taller con sistemas modernos de control de
              producción y calidad.
            </p>
            <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3">
              <div className="border-l-2 border-primary pl-4">
                <p className="text-2xl font-black">1994</p>
                <p className="mt-1 text-xs text-muted-foreground">Fundación</p>
              </div>
              <div className="border-l-2 border-primary pl-4">
                <p className="text-2xl font-black">34</p>
                <p className="mt-1 text-xs text-muted-foreground">Profesionales</p>
              </div>
              <div className="border-l-2 border-primary pl-4">
                <p className="text-2xl font-black">ISO</p>
                <p className="mt-1 text-xs text-muted-foreground">Sistema 9001</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="sectores" className="border-b">
        <div className="mx-auto w-full max-w-6xl px-5 py-20 md:px-8">
          <div className="mb-10 flex items-end justify-between gap-6">
            <div>
              <p className="text-xs font-black uppercase tracking-[0.22em] text-primary">
                Aplicaciones
              </p>
              <h2 className="mt-3 text-3xl font-black sm:text-4xl">Sectores que atendemos</h2>
            </div>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { title: "Aeronáutica", text: "Componentes y series controladas.", Icon: Plane },
              { title: "Automoción", text: "Piezas funcionales y repetibles.", Icon: Cog },
              { title: "Energía", text: "Soluciones para entornos exigentes.", Icon: Zap },
              { title: "Bienes de equipo", text: "Subconjuntos industriales precisos.", Icon: Settings2 },
            ].map(({ title, text, Icon }) => (
              <article key={title} className="industrial-shadow rounded-lg border bg-card p-6">
                <Icon className="h-7 w-7 text-primary" />
                <h3 className="mt-8 text-lg font-black">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="border-b bg-card">
        <div className="mx-auto w-full max-w-6xl px-5 py-20 md:px-8">
          <p className="text-xs font-black uppercase tracking-[0.22em] text-primary">
            Medios productivos
          </p>
          <h2 className="mt-3 text-3xl font-black sm:text-4xl">Parque de máquinas</h2>
          <div className="mt-10 divide-y border-y">
            {[
              ["Centros CNC", "Mecanizado vertical y 5 ejes", Gauge],
              ["Tornos CNC", "Cabezal móvil y herramienta motorizada", Cog],
              ["Rectificadoras", "Acabado cilíndrico CNC", Wrench],
              ["Metrología", "Medición dimensional y trazabilidad", Ruler],
              ["Materiales especiales", "Control de aleaciones y piezas críticas", Gem],
            ].map(([title, text, Icon]) => (
              <div key={String(title)} className="grid items-center gap-4 py-5 sm:grid-cols-[48px_1fr_1fr]">
                <div className="flex h-10 w-10 items-center justify-center rounded-md bg-primary/10 text-primary">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="font-black">{String(title)}</h3>
                <p className="text-sm text-muted-foreground">{String(text)}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
