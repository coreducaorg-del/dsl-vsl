import type { Metadata } from "next";
import Footer from "@/components/Footer";

// Página de membros: não deve aparecer no Google.
export const metadata: Metadata = {
  robots: { index: false, follow: false },
};

export default function Membros() {
  return (
    <div className="flex min-h-screen flex-col bg-white">
      <main className="flex flex-1 items-center justify-center px-4 py-10">
        {/* Placeholder do vídeo (16:9). Trocar pelo player quando definido. */}
        <div className="flex aspect-video w-full max-w-[880px] items-center justify-center rounded-lg bg-neutral-900">
          <svg
            aria-hidden="true"
            viewBox="0 0 64 64"
            className="h-16 w-16 text-white/80 sm:h-20 sm:w-20"
            fill="none"
          >
            <circle cx="32" cy="32" r="29" stroke="currentColor" strokeWidth="3" />
            <path d="M26 20.5v23l19-11.5-19-11.5Z" fill="currentColor" />
          </svg>
        </div>
      </main>

      <Footer />
    </div>
  );
}
