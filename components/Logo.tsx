import Link from "next/link";

type LogoProps = {
  className?: string;
  compact?: boolean;
};

export function Logo({ className = "", compact = false }: LogoProps) {
  return (
    <Link
      href="/"
      aria-label="Ir a la portada de TXIRBIL"
      className={`inline-flex items-center gap-3 ${className}`}
    >
      <svg
        viewBox="0 0 44 44"
        role="img"
        aria-label="Símbolo de viruta metálica TXIRBIL"
        className="h-10 w-10 shrink-0"
      >
        <rect width="44" height="44" rx="8" fill="hsl(var(--foreground))" />
        <path
          d="M9 29.5 15.5 13l4.2 16.5-4.8 3.5L9 29.5Z"
          fill="hsl(var(--primary))"
        />
        <path
          d="m18 30 7.5-17.5L29 29l-5.2 4L18 30Z"
          fill="hsl(var(--accent-foreground))"
        />
        <path
          d="m27.5 30.5 5.8-13.2 2.7 12-3.8 3.7-4.7-2.5Z"
          fill="hsl(var(--primary))"
          opacity=".78"
        />
      </svg>
      {!compact && (
        <span className="leading-none">
          <span className="block text-[15px] font-black tracking-[0.16em]">
            TXIRBIL
          </span>
          <span className="mt-1 block text-[9px] font-bold uppercase tracking-[0.22em] text-muted-foreground">
            Mecanizados
          </span>
        </span>
      )}
    </Link>
  );
}
