import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Logo } from "@/components/Logo";

export default function Page() {
  return (
    <div className="industrial-grid flex min-h-svh w-full items-center justify-center p-6 md:p-10">
      <div className="flex w-full max-w-sm flex-col gap-6">
        <Logo />
        <div className="flex flex-col gap-6">
          <Card className="shadow-none">
            <CardHeader className="px-0 pt-0">
              <CardTitle className="text-3xl font-extrabold">
                Cuenta creada
              </CardTitle>
              <CardDescription>Revise su correo electrónico</CardDescription>
            </CardHeader>
            <CardContent className="px-0">
              <p className="text-sm text-muted-foreground">
                La cuenta se ha creado correctamente. Confirme su correo antes
                de iniciar sesión.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
