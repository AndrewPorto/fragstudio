# fragstudio

Landing page da **FRAG** — estúdio de marca, produção audiovisual e performance.

Posicionamento: _empresas extraordinárias não passam despercebidas._

## Stack

- **Vite** + **React 18** + **TypeScript**
- **Tailwind CSS** + **shadcn/ui**
- **GSAP / ScrollTrigger** — animações dirigidas pelo scroll
- **Framer Motion** — animações de entrada das seções estáticas

## Rodando localmente

```sh
npm install
npm run dev
```

Outros scripts: `npm run build`, `npm run preview`, `npm run lint`, `npm test`.

## Estrutura da página

A ordem das seções vive em [`src/pages/Index.tsx`](src/pages/Index.tsx):

| Seção | Arquivo | Papel |
| --- | --- | --- |
| Hero | `HeroSection.tsx` | Três capítulos sobre a sequência de frames do retrato |
| Manifesto | `QuoteSection.tsx` | "Empresas extraordinárias não nascem por acaso" |
| Ofício | `BrandSection.tsx` | Sequência da ilha de edição + pontos de contato |
| Serviços | `ServicesSection.tsx` | Os 7 serviços em grid |
| Percepção | `PerceptionSection.tsx` | "O mercado não compra apenas qualidade" |
| Fundador | `FounderSection.tsx` | Daniel Fraga |
| CTA | `CTASection.tsx` | Fecho + WhatsApp |

## Sequências de frames

Hero e Ofício não usam `<video>`. Eles desenham uma sequência de JPEGs em
`<canvas>`, através do hook [`useFrameSequence`](src/hooks/use-frame-sequence.ts).

Dois motivos:

1. **Scrub confiável** — animar `video.currentTime` pelo scroll é instável entre
   browsers (especialmente Safari/iOS, que exige um `play()/pause()` antes).
2. **Controle do enquadramento** — o hook implementa a math de _cover_ com ponto
   focal configurável, então dá para deslocar o sujeito para fora da área onde o
   texto vive. No hero o modelo é centralizado no frame original e é empurrado
   para a direita (`focal.x = 0.24`), liberando a coluna esquerda.

O hook também faz preload paralelo, cai no frame carregado mais próximo enquanto
o resto chega (`nearestLoaded`), respeita `devicePixelRatio` e redesenha no
resize. A sequência da ilha de edição carrega com `lazy: true`, disparada por
`IntersectionObserver` a 1,5 viewport de distância.

### Regenerando os frames

Os JPEGs em `public/frames/` e `public/frames-editor/` são gerados dos MP4 na
raiz de `public/` com ffmpeg — um frame a cada dois (121 de 241):

```sh
# Hero (retrato)
ffmpeg -i public/video-hero.mp4 \
  -vf "select='not(mod(n\,2))',scale=1280:-2" \
  -fps_mode passthrough -q:v 6 public/frames/f_%04d.jpg

# Ofício (ilha de edição)
ffmpeg -i public/video-editor.mp4 \
  -vf "select='not(mod(n\,2))',scale=1200:-2" \
  -fps_mode passthrough -q:v 8 public/frames-editor/f_%04d.jpg
```

Se mudar a quantidade de frames, atualize `FRAME_COUNT` no componente
correspondente.

## Header e seções pinadas

O header é `sticky` e ocupa altura própria via a variável CSS `--nav-h`
(definida em [`src/index.css`](src/index.css)). As seções pinadas descontam essa
altura (`h-[calc(100vh-var(--nav-h))]`) e o ScrollTrigger pina com
`start: "top top+=" + navHeight()` — sem isso o conteúdo passaria por baixo do
header ao rolar.

## Identidade visual

Tokens em `src/index.css`: fundo `0 0% 4%`, vermelho de marca `4 80% 50%`,
tipografia Outfit (display) + Space Grotesk (corpo). Utilitários próprios:
`.text-stroke-dark`, `.line-through-custom`, `.section-light`, `.noise-overlay`.
