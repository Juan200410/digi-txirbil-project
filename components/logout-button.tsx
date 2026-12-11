"use client";

import { createClient } from "@/lib/supabase/client";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";

export function LogoutButton() {
  const router = useRouter();

  const logout = async () => {
    const supabase = createClient();
    await supabase.auth.signOut();
    document.cookie =
      "txirbil_remember_session=; Path=/; Max-Age=0; SameSite=Lax";
    document.cookie =
      "txirbil_session_only=; Path=/; Max-Age=0; SameSite=Lax";
    router.push("/auth/login");
  };

  return (
    <Button size="sm" variant="outline" onClick={logout}>
      Cerrar sesión
    </Button>
  );
}
