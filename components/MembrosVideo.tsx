"use client";

import { useEffect, useState } from "react";

const IFRAME_ID = "panda-37ab5bf3-6a9c-4c8b-84d4-73b7abefc6a3";
const IFRAME_SRC =
  "https://player-vz-52703098-ed8.tv.pandavideo.com.br/embed/?v=37ab5bf3-6a9c-4c8b-84d4-73b7abefc6a3";
const PANDA_API_SRC = "https://player.pandavideo.com.br/api.v2.js";
const WHATSAPP_URL =
  "https://wa.me/5511957228762?text=Gostaria%20de%20saber%20mais%20sobre%20o%20Dominando%20o%20Coreano";

// Segundo do vídeo em que o botão aparece (208 = 3min28s). Para testar sem
// esperar, abra /membros?botao=5 (o botão aparece aos 5 segundos).
const SEGUNDOS_PARA_BOTAO = 208;

type PandaEvent = {
  message?: string;
  currentTime?: number;
  isMutedIndicator?: boolean;
};

type PandaPlayerInstance = {
  onEvent: (callback: (event: PandaEvent) => void) => void;
};

// Tipo local em vez de `declare global`: components/PandaPlayer.tsx já declara
// window.PandaPlayer com outro formato, e as duas declarações conflitam.
type PandaWindow = {
  pandascripttag?: Array<() => void>;
  PandaPlayer?: new (
    iframeId: string,
    options: { onReady: () => void }
  ) => PandaPlayerInstance;
};

export default function MembrosVideo() {
  // Só vai de false para true: voltar o vídeo não esconde o botão.
  const [showButton, setShowButton] = useState(false);

  useEffect(() => {
    let cancelado = false;

    const parametro = new URLSearchParams(window.location.search).get("botao");
    const segundos = Number(parametro);
    const limite =
      parametro?.trim() && Number.isFinite(segundos) && segundos >= 0
        ? segundos
        : SEGUNDOS_PARA_BOTAO;

    const aoReceberEvento = (evento: PandaEvent) => {
      // isMutedIndicator: prévia silenciosa do player, não é a pessoa
      // assistindo (a própria API do Panda também ignora).
      if (cancelado || evento.isMutedIndicator) return;
      if (
        evento.message === "panda_timeupdate" &&
        typeof evento.currentTime === "number" &&
        evento.currentTime >= limite
      ) {
        setShowButton(true);
      }
    };

    // Reforço: lê direto as mensagens do iframe, caso o onReady da API
    // não dispare.
    const aoReceberMensagem = (e: MessageEvent) => {
      const iframe = document.getElementById(IFRAME_ID);
      if (!(iframe instanceof HTMLIFrameElement)) return;
      if (e.source !== iframe.contentWindow) return;

      let dados: unknown = e.data;
      if (typeof dados === "string") {
        try {
          dados = JSON.parse(dados);
        } catch {
          return;
        }
      }
      if (dados && typeof dados === "object") {
        aoReceberEvento(dados as PandaEvent);
      }
    };
    window.addEventListener("message", aoReceberMensagem);

    const janela = window as unknown as PandaWindow;
    janela.pandascripttag = janela.pandascripttag || [];
    janela.pandascripttag.push(() => {
      if (cancelado || !janela.PandaPlayer) return;
      const player = new janela.PandaPlayer(IFRAME_ID, {
        onReady: () => player.onEvent(aoReceberEvento),
      });
    });

    if (!document.querySelector(`script[src="${PANDA_API_SRC}"]`)) {
      const script = document.createElement("script");
      script.src = PANDA_API_SRC;
      script.async = true;
      document.head.appendChild(script);
    }

    return () => {
      cancelado = true;
      window.removeEventListener("message", aoReceberMensagem);
    };
  }, []);

  return (
    // A largura acompanha a altura da tela. Computador: 280px = espaçamento
    // do main + rodapé + botão + folga (cabe numa dobra). Celular: reserva só
    // o topo e o botão (128px), para o botão aparecer dentro da tela.
    <div className="mx-auto w-full max-w-[clamp(240px,calc((100svh_-_128px)*9/16),420px)] sm:max-w-[clamp(240px,calc((100svh_-_280px)*9/16),420px)]">
      {/* Proporção 9:16. Fica numa caixa separada porque o padding-top em %
          é calculado sobre a largura da caixa de fora. */}
      <div
        className="overflow-hidden rounded-lg"
        style={{
          position: "relative",
          width: "100%",
          paddingTop: "177.77777777777777%",
        }}
      >
        <iframe
          id={IFRAME_ID}
          src={IFRAME_SRC}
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

      {/* Sempre no layout (o espaço já fica reservado); só muda a
          visibilidade, com transição de 400ms. */}
      <a
        href={WHATSAPP_URL}
        target="_blank"
        rel="noopener noreferrer"
        className={`mt-4 flex h-14 w-full items-center justify-center rounded-[10px] bg-[#04a202] px-4 text-center text-lg font-extrabold text-white no-underline shadow-md transition-[opacity,visibility,background-color] duration-[400ms] hover:bg-[#00a30b] hover:text-white ${
          showButton ? "visible opacity-100" : "invisible opacity-0"
        }`}
      >
        Falar no WhatsApp
      </a>
    </div>
  );
}
