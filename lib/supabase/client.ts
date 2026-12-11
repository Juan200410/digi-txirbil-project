import { createBrowserClient } from "@supabase/ssr";

export function createClient() {
  const rememberSession =
    typeof document !== "undefined" &&
    document.cookie
      .split("; ")
      .some((cookie) => cookie.startsWith("txirbil_remember_session=1"));

  return createBrowserClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!,
    {
      cookieOptions: rememberSession
        ? { maxAge: 60 * 60 * 24 * 30 }
        : {},
    },
  );
}
