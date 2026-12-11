import Link from "next/link";
import { Logo } from "@/components/Logo";
import { ThemeSwitcher } from "@/components/theme-switcher";

export function Footer() {
  return (
    <footer className="border-t bg-card">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-8 px-5 py-10 md:px-8 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <Logo />
          <p className="mt-4 max-w-md text-sm leading-6 text-muted-foreground">
            Mecanizado de precisión para sectores industriales exigentes.
            Margen izquierda de Bizkaia.
          </p>
        </div>
        <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:gap-8">
          <nav aria-label="Información legal" className="flex flex-wrap gap-5 text-sm">
            <Link className="hover:text-primary" href="/legal/aviso-legal">
              Aviso legal
            </Link>
            <Link className="hover:text-primary" href="/legal/privacidad">
              Privacidad
            </Link>
            <Link className="hover:text-primary" href="/legal/cookies">
              Cookies
            </Link>
          </nav>
          <ThemeSwitcher />
        </div>
      </div>
      <div className="border-t">
        <p className="mx-auto w-full max-w-6xl px-5 py-5 text-xs text-muted-foreground md:px-8">
          © 2026 TXIRBIL Mecanizados S.L. · Empresa ficticia con fines educativos
        </p>
      </div>
    </footer>
  );
}
