"use client";

import { cn } from "@/lib/utils";
import { createClient } from "@/lib/supabase/client";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Logo } from "@/components/Logo";
import { Checkbox } from "@/components/ui/checkbox";
import { useEffect } from "react";

export function LoginForm({
  className,
  ...props
}: React.ComponentPropsWithoutRef<"div">) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [rememberSession, setRememberSession] = useState(false);
  const [allowPasswordManager, setAllowPasswordManager] = useState(true);
  const router = useRouter();

  useEffect(() => {
    setRememberSession(
      document.cookie
        .split("; ")
        .some((cookie) => cookie.startsWith("txirbil_remember_session=1")),
    );
  }, []);

  const saveSessionPreference = () => {
    document.cookie =
      "txirbil_remember_session=; Path=/; Max-Age=0; SameSite=Lax";

    if (rememberSession) {
      document.cookie =
        "txirbil_remember_session=1; Path=/; Max-Age=2592000; SameSite=Lax";
    }
  };

  const handleLogin = async (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    saveSessionPreference();
    const supabase = createClient();
    setIsLoading(true);
    setError(null);

    try {
      const { error } = await supabase.auth.signInWithPassword({
        email,
        password,
      });
      if (error) throw error;
      // Update this route to redirect to an authenticated route. The user already has an active session.
      router.push("/protected");
      router.refresh();
    } catch (error: unknown) {
      setError(
        error instanceof Error
          ? "No se ha podido iniciar sesión. Compruebe sus credenciales."
          : "Ha ocurrido un error inesperado.",
      );
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className={cn("flex w-full max-w-sm flex-col gap-6", className)} {...props}>
      <Logo />
      <Card className="industrial-shadow border-0 shadow-none">
        <CardHeader className="px-0 pt-0">
          <CardTitle className="text-3xl font-extrabold">Iniciar sesión</CardTitle>
          <CardDescription className="pt-1 text-sm">
            Introduzca sus credenciales para acceder al sistema.
          </CardDescription>
        </CardHeader>
        <CardContent className="px-0">
          <form onSubmit={handleLogin}>
            <div className="flex flex-col gap-5">
              <div className="grid gap-2">
                <Label htmlFor="email">Correo electrónico</Label>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="username"
                  placeholder="usuario@txirbil.com"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>
              <div className="grid gap-2">
                <div className="flex items-center">
                  <Label htmlFor="password">Contraseña</Label>
                  <Link
                    href="/auth/forgot-password"
                    className="ml-auto inline-block text-xs font-semibold text-primary underline-offset-4 hover:underline"
                  >
                    ¿Ha olvidado la contraseña?
                  </Link>
                </div>
                <Input
                  id="password"
                  name="password"
                  type="password"
                  autoComplete={
                    allowPasswordManager ? "current-password" : "off"
                  }
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
              </div>
              <div className="flex items-center gap-2">
                <Checkbox
                  id="remember-session"
                  checked={rememberSession}
                  onCheckedChange={(checked) =>
                    setRememberSession(checked === true)
                  }
                />
                <Label
                  htmlFor="remember-session"
                  className="cursor-pointer text-sm font-normal"
                >
                  Mantener la sesión iniciada
                </Label>
              </div>
              <div className="flex items-center gap-2">
                <Checkbox
                  id="allow-password-manager"
                  checked={allowPasswordManager}
                  onCheckedChange={(checked) =>
                    setAllowPasswordManager(checked === true)
                  }
                />
                <Label
                  htmlFor="allow-password-manager"
                  className="cursor-pointer text-sm font-normal"
                >
                  Permitir recordar mi contraseña en este navegador
                </Label>
              </div>
              {error && <p className="text-sm text-red-500">{error}</p>}
              <Button type="submit" className="h-11 w-full font-bold" disabled={isLoading}>
                {isLoading ? "Accediendo..." : "Acceder"}
              </Button>
            </div>
            <div className="mt-5 text-center text-sm text-muted-foreground">
              ¿No tiene una cuenta?{" "}
              <Link
                href="/auth/sign-up"
                className="font-semibold text-primary underline underline-offset-4"
              >
                Crear cuenta
              </Link>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
