import { EnvVarWarning } from "@/components/env-var-warning";
import { AuthButton } from "@/components/auth-button";
import { hasEnvVars } from "@/lib/utils";
import { Suspense } from "react";
import { Logo } from "@/components/Logo";

export function SiteHeader() {
  return (
    <nav className="flex h-16 w-full justify-center border-b bg-background/95 backdrop-blur">
      <div className="flex w-full max-w-6xl items-center justify-between px-5 text-sm md:px-8">
        <Logo />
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
