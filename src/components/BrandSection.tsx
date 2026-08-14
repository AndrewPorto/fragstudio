import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useFrameSequence } from "@/hooks/use-frame-sequence";

gsap.registerPlugin(ScrollTrigger);

const FRAME_COUNT = 121;

const touchpoints = [
  { label: "Cada vídeo", note: "Captação e edição cinematográfica" },
  { label: "Cada anúncio", note: "Criativos feitos para converter" },
  { label: "Cada página", note: "Landing pages que sustentam a promessa" },
  { label: "Cada campanha", note: "Tráfego pago com direção" },
];

/**
 * Bloco do ofício, sobre a sequência da ilha de edição.
 *
 * O vídeo é um push-in lento: o lado esquerdo do frame é escuro e vazio,
 * então o texto ocupa essa área e o editor permanece visível à direita.
 * Os pontos de contato entram um a um conforme o push-in avança.
 */
const BrandSection = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);

  const { canvasRef, stateRef, render, ready } = useFrameSequence({
    count: FRAME_COUNT,
    src: (i) => `/frames-editor/f_${String(i + 1).padStart(4, "0")}.jpg`,
    focal: { x: 0.62, y: 0.4 },
    focalMobile: { x: 0.62, y: 0.32 },
    // Só baixa quando o usuário se aproxima — mantém o carregamento inicial leve
    lazy: true,
  });

  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const navHeight = () =>
      document.querySelector("[data-navbar]")?.getBoundingClientRect().height ?? 0;

    const ctx = gsap.context(() => {
      // Entrada do título quando a seção se aproxima (não depende do scrub)
      gsap.from("[data-brand-line]", {
        yPercent: 110,
        duration: 1,
        ease: "power4.out",
        stagger: 0.08,
        scrollTrigger: { trigger: section, start: "top 65%" },
      });

      if (reduceMotion) {
        gsap.set("[data-touchpoint]", { autoAlpha: 1, x: 0 });
        return;
      }

      const tl = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: {
          trigger: section,
          start: () => `top top+=${navHeight()}`,
          end: "+=200%",
          scrub: 0.45,
          pin: true,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });

      // A ilha de edição avança conforme o scroll
      tl.to(stateRef.current, { frame: FRAME_COUNT - 1, duration: 1, onUpdate: render }, 0);
      tl.to(stateRef.current, { zoom: 1.08, duration: 1, onUpdate: render }, 0);
      tl.fromTo(progressRef.current, { scaleX: 0 }, { scaleX: 1, duration: 1 }, 0);

      // Cada ponto de contato entra em um momento distinto e permanece
      touchpoints.forEach((_, i) => {
        tl.fromTo(
          `[data-touchpoint="${i}"]`,
          { autoAlpha: 0, x: -24 },
          { autoAlpha: 1, x: 0, duration: 0.08, ease: "power2.out" },
          0.16 + i * 0.13
        );
      });

      // Fecho
      tl.fromTo(
        "[data-brand-close]",
        { autoAlpha: 0, y: 24 },
        { autoAlpha: 1, y: 0, duration: 0.1, ease: "power2.out" },
        0.74
      );
    }, section);

    return () => ctx.revert();
  }, [render, stateRef]);

  return (
    <section
      ref={sectionRef}
      className="relative h-[calc(100vh-var(--nav-h))] w-full overflow-hidden bg-background"
    >
      {/* Sequência de frames — ilha de edição */}
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className={`absolute inset-0 h-full w-full transition-opacity duration-700 ${
          ready ? "opacity-100" : "opacity-0"
        }`}
      />

      {/* Leitura: escurece a esquerda (desktop) e o rodapé (mobile) */}
      <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-background/30 lg:bg-gradient-to-r lg:from-background lg:via-background/80 lg:to-transparent" />

      {/* Texto */}
      <div className="absolute inset-0 z-10 flex items-end pb-20 lg:items-center lg:pb-0">
        <div className="mx-auto w-full max-w-7xl px-6 md:px-12 lg:px-20">
          <div className="w-full lg:max-w-[34rem]">
            <span className="mb-4 block font-display text-[10px] font-semibold uppercase tracking-[0.5em] text-primary">
              Percepção de valor
            </span>

            <h2 className="font-display text-[1.85rem] font-black uppercase leading-[0.94] tracking-tight sm:text-4xl md:text-5xl lg:text-[3.1rem]">
              <span className="block overflow-hidden pb-[0.08em]">
                <span data-brand-line className="block">
                  Construímos marcas
                </span>
              </span>
              <span className="block overflow-hidden pb-[0.08em]">
                <span data-brand-line className="block text-stroke-dark">
                  que inspiram
                </span>
              </span>
              <span className="block overflow-hidden pb-[0.08em]">
                <span data-brand-line className="block text-primary">
                  confiança
                </span>
              </span>
            </h2>

            <p className="mt-5 max-w-md font-body text-[13px] leading-relaxed text-foreground/75 md:text-sm">
              Não produzimos conteúdo apenas para preencher um calendário. Criamos uma presença
              capaz de aumentar o valor percebido da sua empresa em cada ponto de contato.
            </p>

            <ul className="mt-8 space-y-3 border-l border-border pl-6">
              {touchpoints.map((item, i) => (
                <li
                  key={item.label}
                  data-touchpoint={i}
                  className="invisible flex items-baseline gap-3 opacity-0"
                >
                  <span className="font-display text-xs font-bold uppercase tracking-[0.2em] text-foreground">
                    {item.label}
                  </span>
                  <span className="font-body text-[11px] text-muted-foreground md:text-xs">
                    {item.note}
                  </span>
                </li>
              ))}
            </ul>

            <p
              data-brand-close
              className="invisible mt-8 max-w-md font-body text-[13px] leading-relaxed text-foreground opacity-0 md:text-sm"
            >
              Tudo faz parte de uma única estratégia:{" "}
              <span className="text-primary">transformar percepção em crescimento.</span>
            </p>
          </div>
        </div>
      </div>

      {/* Progresso */}
      <div className="absolute inset-x-0 bottom-0 z-20 h-[2px] bg-foreground/10">
        <div ref={progressRef} className="h-full origin-left scale-x-0 bg-primary" />
      </div>
    </section>
  );
};

export default BrandSection;
