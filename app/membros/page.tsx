import type { Metadata } from "next";
import Footer from "@/components/Footer";
import MembrosVideo from "@/components/MembrosVideo";

// Página de membros: não deve aparecer no Google.
export const metadata: Metadata = {
  robots: { index: false, follow: false },
};

export default function Membros() {
  return (
    <div className="flex min-h-screen flex-col bg-white">
      <main className="flex flex-1 items-center justify-center px-4 py-10">
        <MembrosVideo />
      </main>

      <Footer />
    </div>
  );
}
