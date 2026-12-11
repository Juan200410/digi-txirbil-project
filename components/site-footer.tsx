import { ThemeSwitcher } from "@/components/theme-switcher";

export function SiteFooter() {
  return (
    <footer className="w-full border-t bg-card">
      <div className="mx-auto flex min-h-16 w-full max-w-6xl flex-col items-center justify-between gap-3 px-5 py-5 text-xs text-muted-foreground sm:flex-row md:px-8">
        <p>TXIRBIL Mecanizados S.L. · Sistema de gestión de planta</p>
        <ThemeSwitcher />
      </div>
    </footer>
  );
}
