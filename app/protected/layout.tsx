import { ProtectedNavigation } from "@/components/ProtectedNavigation";

// Todo lo que esté dentro de /protected exige haber iniciado sesión
// (lo controla proxy.ts + lib/supabase/proxy.ts).
export default function ProtectedLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <main className="min-h-screen bg-background md:flex">
      <ProtectedNavigation />
      <div className="min-w-0 flex-1 px-5 py-8 md:px-10 md:py-10 lg:px-12">
        <div className="mx-auto w-full max-w-6xl">{children}</div>
      </div>
    </main>
  );
}
