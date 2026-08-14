import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useFrameSequence } from "@/hooks/use-frame-sequence";

gsap.registerPlugin(ScrollTrigger);

const WHATSAPP = "https://wa.me/5551997594479";
const FRAME_COUNT = 121;

/**
 * Hero em três capítulos sobre uma sequência de frames.
 *
 * O sujeito do vídeo é centralizado, então o enquadramento é deslocado
 * (focal.x = 0.24) para jogá-lo à direita e liberar a coluna esquerda:
 * nenhuma frase cobre o rosto.
 *
 *   ┌───────────────────────────────┐
 *   │  TEXTO            ▐ sujeito ▌ │
 *   └───────────────────────────────┘
 */
const HeroSection = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);
  const hintRef = useRef<HTMLDivElement>(null);
  const chapterRef = useRef<HTMLSpanElement>(null);

  const { canvasRef, stateRef, render, ready } = useFrameSequence({
    count: FRAME_COUNT,
    src: (i) => `/frames/f_${String(i + 1).padStart(4, "0")}.jpg`,
    focal: { x: 0.24, y: 0.14 },
    focalMobile: { x: 0.5, y: 0.12 },
  });

  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // Altura real do header sticky, lida a cada refresh (muda com o breakpoint)
    const navHeight = () =>
      document.querySelector("[data-navbar]")?.getBoundingClientRect().height ?? 0;

    const ctx = gsap.context(() => {
      gsap
        .timeline({ delay: 0.25 })
        .from("[data-s1-line]", { yPercent: 110, duration: 1.15, ease: "power4.out", stagger: 0.1 })
        .from(
          "[data-s1-fade]",
          { y: 20, opacity: 0, duration: 0.8, ease: "power2.out", stagger: 0.1 },
          0.5
        )
        .from([hintRef.current, chapterRef.current], { opacity: 0, duration: 0.6 }, 0.9);

      if (reduceMotion) {
        gsap.set("[data-scene='2'], [data-scene='3']", { display: "none" });
        return;
      }

      const tl = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: {
          trigger: section,
          // Pina logo abaixo do header sticky, nunca por baixo dele
          start: () => `top top+=${navHeight()}`,
          end: "+=320%",
          scrub: 0.45,
          pin: true,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            if (!chapterRef.current) return;
            const chapter = self.progress < 0.3 ? "01" : self.progress < 0.62 ? "02" : "03";
            if (chapterRef.current.textContent !== chapter) {
              chapterRef.current.textContent = chapter;
            }
          },
        },
      });

      // Trilhas contínuas: a sequência de frames e um zoom lento
      tl.to(stateRef.current, { frame: FRAME_COUNT - 1, duration: 1, onUpdate: render }, 0);
      tl.to(stateRef.current, { zoom: 1.14, duration: 1, onUpdate: render }, 0);
      tl.fromTo(progressRef.current, { scaleX: 0 }, { scaleX: 1, duration: 1 }, 0);
      tl.to(hintRef.current, { opacity: 0, duration: 0.05 }, 0.02);

      // Cena 1 sai
      tl.to(
        "[data-s1-line]",
        { yPercent: -110, duration: 0.09, ease: "power2.in", stagger: 0.02 },
        0.15
      );
      tl.to("[data-s1-fade]", { opacity: 0, y: -24, duration: 0.07, ease: "power1.in" }, 0.16);

      // Cena 2
      tl.fromTo(
        "[data-scene='2']",
        { autoAlpha: 0, y: 48 },
        { autoAlpha: 1, y: 0, duration: 0.09, ease: "power2.out" },
        0.34
      );
      tl.to("[data-scene='2']", { autoAlpha: 0, y: -48, duration: 0.08, ease: "power2.in" }, 0.55);

      // Cena 3 (CTA) — entra e segura até o fim
      tl.fromTo(
        "[data-scene='3']",
        { autoAlpha: 0, y: 48 },
        { autoAlpha: 1, y: 0, duration: 0.09, ease: "power2.out" },
        0.72
      );
      tl.fromTo("[data-hero-dim]", { opacity: 0 }, { opacity: 1, duration: 0.14 }, 0.74);
    }, section);

    return () => ctx.revert();
  }, [render, stateRef]);

  return (
    <section
      ref={sectionRef}
      className="relative h-[calc(100vh-var(--nav-h))] w-full overflow-hidden bg-background"
    >
      {/* Sequência de frames */}
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className={`absolute inset-0 h-full w-full transition-opacity duration-700 ${
          ready ? "opacity-100" : "opacity-0"
        }`}
      />

      {/* Leitura: escurece a esquerda (desktop) e o rodapé (mobile) */}
      <div className="absolute inset-0 bg-gradient-to-t from-background via-background/45 to-background/20 lg:bg-gradient-to-r lg:from-background lg:via-background/70 lg:to-transparent" />
      <div data-hero-dim className="absolute inset-0 bg-background/85 opacity-0" />

      {/* Palco do texto — sempre na coluna esquerda */}
      <div className="absolute inset-0 z-10 flex items-end pb-24 lg:items-center lg:pb-0">
        <div className="mx-auto w-full max-w-7xl px-6 md:px-12 lg:px-20">
          <div className="relative min-h-[20rem] w-full lg:max-w-[36rem]">
            {/* ---------- Cena 1 — abertura ---------- */}
            <div data-scene="1" className="absolute inset-x-0 top-0">
              <div
                data-s1-fade
                className="mb-6 inline-flex rounded-full border border-foreground/20 bg-background/40 px-4 py-1.5 backdrop-blur-sm sm:px-5"
              >
                <span className="flex items-center gap-2 font-display text-[10px] font-semibold uppercase tracking-[0.35em] text-foreground/80 md:text-xs">
                  <span className="relative flex h-2 w-2">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-75" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-primary" />
                  </span>
                  Marca, percepção e vendas
                </span>
              </div>

              <h1 className="font-display text-[1.85rem] font-black uppercase leading-[0.94] tracking-tight sm:text-4xl md:text-5xl lg:text-[3.35rem]">
                <span className="block overflow-hidden pb-[0.08em]">
                  <span data-s1-line className="block">
                    Empresas
                  </span>
                </span>
                <span className="block overflow-hidden pb-[0.08em]">
                  <span data-s1-line className="block text-primary">
                    extraordinárias
                  </span>
                </span>
                <span className="block overflow-hidden pb-[0.08em]">
                  <span data-s1-line className="block text-stroke-dark">
                    não passam
                  </span>
                </span>
                <span className="block overflow-hidden pb-[0.08em]">
                  <span data-s1-line className="block">
                    despercebidas
                  </span>
                </span>
              </h1>

              <p
                data-s1-fade
                className="mt-5 max-w-md font-body text-[13px] leading-relaxed text-foreground/75 md:text-sm"
              >
                A FRAG constrói marcas que inspiram confiança, aumentam a percepção de valor e
                transformam atenção em vendas.
              </p>
            </div>

            {/* ---------- Cena 2 — a tese ---------- */}
            <div data-scene="2" className="invisible absolute inset-x-0 top-0 opacity-0">
              <span className="mb-5 block font-display text-[10px] font-semibold uppercase tracking-[0.5em] text-primary">
                A verdade é simples
              </span>
              <p className="font-display text-[1.85rem] font-black uppercase leading-[0.96] tracking-tight sm:text-4xl md:text-5xl lg:text-[3.35rem]">
                O mercado percebe
                <br />
                <span className="text-primary">antes de comprar.</span>
              </p>
              <p className="mt-5 max-w-md font-body text-[13px] leading-relaxed text-foreground/75 md:text-sm">
                Estratégia, produção audiovisual, criativos, tráfego pago e landing pages — tudo
                conectado para fazer sua empresa ser lembrada, desejada e escolhida.
              </p>
            </div>

            {/* ---------- Cena 3 — CTA ---------- */}
            <div data-scene="3" className="invisible absolute inset-x-0 top-0 opacity-0">
              <span className="mb-5 block font-display text-[10px] font-semibold uppercase tracking-[0.5em] text-primary">
                O próximo passo
              </span>
              <p className="font-display text-[1.85rem] font-black uppercase leading-[0.96] tracking-tight sm:text-4xl md:text-5xl lg:text-[3.35rem]">
                Sua empresa
                <br />
                <span className="text-stroke-dark">é excelente.</span>
                <br />
                Agora precisa <span className="text-primary">parecer.</span>
              </p>

              <a
                href={WHATSAPP}
                target="_blank"
                rel="noopener noreferrer"
                className="group mt-8 inline-flex items-center gap-3 bg-primary px-10 py-4 font-display text-[11px] font-bold uppercase tracking-[0.2em] text-primary-foreground transition-all duration-300 hover:gap-5 hover:shadow-[0_0_35px_-5px_hsl(4_80%_50%/0.6)] md:text-xs"
              >
                Quero fortalecer minha marca
                <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Marcador de capítulo */}
      <div className="absolute bottom-8 left-6 z-20 hidden items-center gap-3 md:left-12 lg:left-20 lg:flex">
        <span
          ref={chapterRef}
          className="font-display text-xs font-bold tracking-[0.2em] text-primary"
        >
          01
        </span>
        <span className="h-[1px] w-8 bg-foreground/20" />
        <span className="font-display text-xs tracking-[0.2em] text-muted-foreground">03</span>
      </div>

      {/* Indicador de scroll */}
      <div
        ref={hintRef}
        className="absolute bottom-8 right-6 z-20 hidden flex-col items-center gap-2 md:flex lg:right-20"
      >
        <span className="font-display text-[9px] uppercase tracking-[0.4em] text-muted-foreground [writing-mode:vertical-rl]">
          Role
        </span>
        <span className="h-10 w-[1px] bg-gradient-to-b from-muted-foreground to-transparent" />
      </div>

      {/* Progresso */}
      <div className="absolute inset-x-0 bottom-0 z-20 h-[2px] bg-foreground/10">
        <div ref={progressRef} className="h-full origin-left scale-x-0 bg-primary" />
      </div>
    </section>
  );
};

export default HeroSection;
