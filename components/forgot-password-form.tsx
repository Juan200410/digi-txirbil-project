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
import { useState } from "react";
import { Logo } from "@/components/Logo";

export function ForgotPasswordForm({
  className,
  ...props
}: React.ComponentPropsWithoutRef<"div">) {
  const [email, setEmail] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleForgotPassword = async (
    e: React.SubmitEvent<HTMLFormElement>,
  ) => {
    e.preventDefault();
    const supabase = createClient();
    setIsLoading(true);
    setError(null);

    try {
      // The url which will be included in the email. This URL needs to be configured in your redirect URLs in the Supabase dashboard at https://supabase.com/dashboard/project/_/auth/url-configuration
      const { error } = await supabase.auth.resetPasswordForEmail(email, {
        redirectTo: `${window.location.origin}/auth/update-password`,
      });
      if (error) throw error;
      setSuccess(true);
    } catch (error: unknown) {
      setError(
        error instanceof Error
          ? "No se ha podido enviar el correo de recuperación."
          : "Ha ocurrido un error inesperado.",
      );
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className={cn("flex w-full max-w-sm flex-col gap-6", className)} {...props}>
      <Logo />
      {success ? (
        <Card className="shadow-none">
          <CardHeader className="px-0 pt-0">
            <CardTitle className="text-3xl font-extrabold">Revise su correo</CardTitle>
            <CardDescription>Se han enviado las instrucciones de recuperación.</CardDescription>
          </CardHeader>
          <CardContent className="px-0">
            <p className="text-sm text-muted-foreground">
              Si la cuenta existe, recibirá un correo con el enlace para restablecer la contraseña.
            </p>
          </CardContent>
        </Card>
      ) : (
        <Card className="shadow-none">
          <CardHeader className="px-0 pt-0">
            <CardTitle className="text-3xl font-extrabold">Restablecer contraseña</CardTitle>
            <CardDescription>
              Indique su correo electrónico y le enviaremos un enlace de recuperación.
            </CardDescription>
          </CardHeader>
          <CardContent className="px-0">
            <form onSubmit={handleForgotPassword}>
              <div className="flex flex-col gap-5">
                <div className="grid gap-2">
                  <Label htmlFor="email">Correo electrónico</Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="usuario@txirbil.com"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </div>
                {error && <p className="text-sm text-red-500">{error}</p>}
                <Button type="submit" className="h-11 w-full font-bold" disabled={isLoading}>
                  {isLoading ? "Enviando..." : "Enviar enlace"}
                </Button>
              </div>
              <div className="mt-5 text-center text-sm text-muted-foreground">
                ¿Ya tiene una cuenta?{" "}
                <Link
                  href="/auth/login"
                  className="underline underline-offset-4"
                >
                  Iniciar sesión
                </Link>
              </div>
            </form>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
