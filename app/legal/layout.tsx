import { Footer } from "@/components/Footer";
import { Logo } from "@/components/Logo";

export default function LegalLayout({ children }: { children: React.ReactNode }) {
  return (
    <main className="flex min-h-screen flex-col">
      <header className="border-b">
        <div className="mx-auto flex h-20 w-full max-w-6xl items-center px-5 md:px-8">
          <Logo />
        </div>
      </header>
      <div className="mx-auto w-full max-w-4xl flex-1 px-5 py-16 md:px-8">
        {children}
      </div>
      <Footer />
    </main>
  );
}
