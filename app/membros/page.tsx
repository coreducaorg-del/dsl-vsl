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
        {/* Limita a largura. No computador ela acompanha a altura da tela
            (208px = espaçamento do main + rodapé + folga), para caber numa
            dobra; no celular o vídeo usa a largura disponível. */}
        <div className="mx-auto w-full max-w-[420px] sm:max-w-[clamp(240px,calc((100svh_-_208px)*9/16),420px)]">
          {/* Proporção 9:16. Precisa ficar numa caixa separada: o
              padding-top em % é calculado sobre a largura da caixa de fora. */}
          <div
            className="overflow-hidden rounded-lg"
            style={{
              position: "relative",
              width: "100%",
              paddingTop: "177.77777777777777%",
            }}
          >
            <iframe
              id="panda-37ab5bf3-6a9c-4c8b-84d4-73b7abefc6a3"
              src="https://player-vz-52703098-ed8.tv.pandavideo.com.br/embed/?v=37ab5bf3-6a9c-4c8b-84d4-73b7abefc6a3"
              style={{ border: "none", position: "absolute", top: 0, left: 0 }}
              allow="accelerometer;gyroscope;autoplay;encrypted-media;picture-in-picture"
              allowFullScreen
              width="100%"
              height="100%"
              title="Vídeo"
              // O tipo do <iframe> no React não declara fetchPriority.
              {...({ fetchPriority: "high" } as Record<string, string>)}
            />
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
