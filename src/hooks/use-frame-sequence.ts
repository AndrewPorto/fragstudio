import { useCallback, useEffect, useRef, useState } from "react";

export type FrameFocal = { x: number; y: number };

type FrameSequenceOptions = {
  /** Quantidade de frames da sequência */
  count: number;
  /** Caminho do frame (índice começando em 0) */
  src: (index: number) => string;
  /** Ponto focal do enquadramento "cover" em telas >= 1024px. 0 = topo/esquerda */
  focal?: FrameFocal;
  /** Ponto focal em telas menores (usa `focal` se omitido) */
  focalMobile?: FrameFocal;
  /** Só começa a baixar os frames quando a seção se aproxima da viewport */
  lazy?: boolean;
};

/**
 * Desenha uma sequência de frames em <canvas>, com enquadramento controlado.
 *
 * Usamos canvas em vez de <video> por dois motivos: o scrub de `currentTime`
 * é instável entre browsers, e aqui conseguimos escolher o ponto focal do
 * corte — o que mantém o sujeito fora da área ocupada pelo texto.
 *
 * O avanço é feito escrevendo em `stateRef.current` (normalmente via GSAP) e
 * chamando `render()`.
 */
export function useFrameSequence({
  count,
  src,
  focal = { x: 0.5, y: 0.5 },
  focalMobile,
  lazy = false,
}: FrameSequenceOptions) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const stateRef = useRef({ frame: 0, zoom: 1 });
  const renderRef = useRef<() => void>(() => undefined);
  const [ready, setReady] = useState(false);

  // Mantidos em ref para o efeito não reiniciar a cada render do componente
  const srcRef = useRef(src);
  srcRef.current = src;
  const focalRef = useRef({ focal, focalMobile });
  focalRef.current = { focal, focalMobile };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const context = canvas.getContext("2d", { alpha: false });
    if (!context) return;

    const images: HTMLImageElement[] = new Array(count);
    const loaded: boolean[] = new Array(count).fill(false);
    let cancelled = false;
    let revealed = false;

    // Enquanto o frame pedido não chega, mostra o mais próximo já carregado —
    // assim o scrub nunca trava esperando download.
    const nearestLoaded = (index: number) => {
      if (loaded[index]) return index;
      for (let step = 1; step < count; step++) {
        if (loaded[index - step]) return index - step;
        if (loaded[index + step]) return index + step;
      }
      return -1;
    };

    const render = () => {
      const width = canvas.clientWidth;
      const height = canvas.clientHeight;
      if (!width || !height) return;

      const target = Math.min(count - 1, Math.max(0, Math.round(stateRef.current.frame)));
      const index = nearestLoaded(target);
      if (index < 0) return;

      const img = images[index];
      if (!img?.naturalWidth) return;

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const pixelW = Math.round(width * dpr);
      const pixelH = Math.round(height * dpr);
      if (canvas.width !== pixelW || canvas.height !== pixelH) {
        canvas.width = pixelW;
        canvas.height = pixelH;
      }

      context.setTransform(dpr, 0, 0, dpr, 0, 0);
      context.fillStyle = "#0a0a0a";
      context.fillRect(0, 0, width, height);

      const { focal: wideFocal, focalMobile: smallFocal } = focalRef.current;
      const point = width >= 1024 ? wideFocal : (smallFocal ?? wideFocal);

      const scale =
        Math.max(width / img.naturalWidth, height / img.naturalHeight) * stateRef.current.zoom;
      const drawW = img.naturalWidth * scale;
      const drawH = img.naturalHeight * scale;

      context.drawImage(img, (width - drawW) * point.x, (height - drawH) * point.y, drawW, drawH);
    };

    renderRef.current = render;

    const startLoading = () => {
      for (let i = 0; i < count; i++) {
        const img = new Image();
        img.decoding = "async";
        img.onload = () => {
          if (cancelled) return;
          loaded[i] = true;
          if (!revealed) {
            revealed = true;
            setReady(true);
          }
          render();
        };
        img.src = srcRef.current(i);
        images[i] = img;
      }
    };

    let observer: IntersectionObserver | undefined;
    if (lazy && typeof IntersectionObserver !== "undefined") {
      observer = new IntersectionObserver(
        (entries) => {
          if (entries.some((entry) => entry.isIntersecting)) {
            observer?.disconnect();
            startLoading();
          }
        },
        // Começa a baixar bem antes de aparecer, para chegar pronto
        { rootMargin: "150% 0px" }
      );
      observer.observe(canvas);
    } else {
      startLoading();
    }

    const onResize = () => render();
    window.addEventListener("resize", onResize);

    return () => {
      cancelled = true;
      observer?.disconnect();
      window.removeEventListener("resize", onResize);
      images.forEach((img) => {
        if (img) img.onload = null;
      });
    };
  }, [count, lazy]);

  const render = useCallback(() => renderRef.current(), []);

  return { canvasRef, stateRef, render, ready };
}
