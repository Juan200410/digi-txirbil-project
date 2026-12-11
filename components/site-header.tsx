import { EnvVarWarning } from "@/components/env-var-warning";
import { AuthButton } from "@/components/auth-button";
import { hasEnvVars } from "@/lib/utils";
import Link from "next/link";
import { Suspense } from "react";

export function SiteHeader() {
  return (
    <nav className="flex h-16 w-full justify-center border-b bg-background/95 backdrop-blur">
      <div className="flex w-full max-w-6xl items-center justify-between px-5 text-sm md:px-8">
        <Link href="/" className="flex items-center gap-3">
          <span className="flex h-9 w-9 items-center justify-center rounded-md bg-primary text-sm font-extrabold text-primary-foreground">
            TX
          </span>
          <span className="leading-tight">
            <strong className="block text-sm font-extrabold tracking-wide">TXIRBIL</strong>
            <span className="text-xs font-medium text-muted-foreground">Planta 4.0</span>
          </span>
        </Link>
        {!hasEnvVars ? (
          <EnvVarWarning />
        ) : (
          <Suspense>
            <AuthButton />
          </Suspense>
        )}
      </div>
    </nav>
  );
}
