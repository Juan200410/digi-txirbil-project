"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  BarChart3,
  Bot,
  ClipboardCheck,
  Factory,
  Menu,
  PackageCheck,
  X,
} from "lucide-react";
import { Logo } from "@/components/Logo";
import { LogoutButton } from "@/components/logout-button";

const links = [
  { href: "/protected", label: "Panel de control", Icon: BarChart3 },
  { href: "/protected/ordenes", label: "Órdenes de fabricación", Icon: PackageCheck },
  { href: "/protected/planta", label: "Partes e incidencias", Icon: Factory },
  { href: "/protected/calidad", label: "Calidad", Icon: ClipboardCheck },
  { href: "/protected/asistente", label: "Asistente IA", Icon: Bot },
];

export function ProtectedNavigation() {
  const pathname = usePathname();

  return (
    <>
      <aside className="hidden h-screen w-[272px] shrink-0 border-r bg-card md:flex md:flex-col">
        <div className="flex h-20 items-center border-b px-6">
          <Logo />
        </div>
        <nav aria-label="Navegación privada" className="flex-1 p-4">
          <div className="space-y-1">
            {links.map(({ href, label, Icon }) => {
              const active = pathname === href;
              return (
                <Link
                  key={href}
                  href={href}
                  className={`flex min-h-11 items-center gap-3 rounded-lg px-3 text-sm font-semibold transition ${
                    active
                      ? "bg-primary text-primary-foreground"
                      : "text-muted-foreground hover:bg-secondary hover:text-foreground"
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  {label}
                </Link>
              );
            })}
          </div>
        </nav>
        <div className="border-t p-4">
          <LogoutButton />
        </div>
      </aside>

      <details className="group sticky top-0 z-40 border-b bg-card md:hidden">
        <summary className="flex h-16 list-none items-center justify-between px-5">
          <Logo compact />
          <span className="flex h-9 w-9 items-center justify-center rounded-md border">
            <Menu className="h-5 w-5 group-open:hidden" />
            <X className="hidden h-5 w-5 group-open:block" />
          </span>
        </summary>
        <div className="border-t p-4">
          <nav aria-label="Navegación privada móvil" className="space-y-1">
            {links.map(({ href, label, Icon }) => {
              const active = pathname === href;
              return (
                <Link
                  key={href}
                  href={href}
                  className={`flex min-h-11 items-center gap-3 rounded-lg px-3 text-sm font-semibold ${
                    active
                      ? "bg-primary text-primary-foreground"
                      : "text-muted-foreground hover:bg-secondary"
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  {label}
                </Link>
              );
            })}
          </nav>
          <div className="mt-3 border-t pt-3">
            <LogoutButton />
          </div>
        </div>
      </details>
    </>
  );
}
