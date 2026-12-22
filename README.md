# Pack to Brazil — Landing page

Landing page single-page em Next.js 16 (App Router) + Tailwind CSS v4.

## Rodando

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # build de produção
npm run lint
npm run typecheck
```

## O que configurar

Tudo que muda com frequência está em [`src/config/site.ts`](src/config/site.ts) — não há URL espalhada pelos componentes.

| Campo | Situação |
|---|---|
| `video.url` | `/como-funciona.mp4`, servido pelo próprio domínio — a página não pede nada a terceiros em momento nenhum. O vídeo começa sozinho e mudo; o clique devolve o som. Vazio → a seção cai no card estático. Ver "Trocando o vídeo". |
| `video.orientation` | `'vertical'` → moldura 9:16 dimensionada pela altura da tela (`.hero-video` em `globals.css`); `'wide'` → 16:9 na largura do conteúdo. |
| `externalLinks.whatsapp` | WhatsApp: botão principal "Quero participar do grupo ao vivo" e cartão "Falar com nosso atendimento". Também no JSON-LD e no `/llms.txt`. |
| `externalLinks.shop` | Site de compras: cartão "Conheça nosso site", JSON-LD e `/llms.txt`. |
| `externalLinks.appStoreIos` | Loja iOS: botão "iPhone" do cartão do aplicativo. Também alimenta o `sameAs` e o `MobileApplication` do JSON-LD e o `/llms.txt`. |
| `externalLinks.appStoreAndroid` | Idem, para o botão "Android". |
| `externalLinks.instagram` | Perfil oficial: link do rodapé e `sameAs` do JSON-LD. Não é botão de comando. |
| `NEXT_PUBLIC_SITE_URL` | Domínio de produção, usado em `metadataBase`, no Open Graph, no `robots.txt`, no `sitemap.xml` e no JSON-LD. Fallback: `https://packtobrazil.com`. **Também controla a indexação** — ver Deploy. |

## Estrutura

```
src/app/layout.tsx        fontes (next/font), metadata, Open Graph e ícones
src/app/page.tsx          composição da página + JSON-LD
src/app/robots.ts         robots.txt (libera buscadores e agentes de IA)
src/app/sitemap.ts        sitemap.xml
src/app/manifest.ts       manifest.webmanifest
src/app/llms.txt/         resumo do site em texto puro, para agentes
src/app/llms-full.txt/    guia de importação completo, para agentes
src/components/           Hero, VideoFrame, Separator, CTASection, ContactLinks, Logo, ThemeToggle, ShippingRoute, VideoPlayer, Footer
src/config/site.ts        textos institucionais, links externos e vídeo
src/content/              guia de importação (fonte do llms.txt e do JSON-LD)
src/lib/                  contrato do tema, JSON-LD e arquivos llms.txt
public/logo/              light.png e dark.png (arte oficial por tema)
public/                   ícones, opengraph-image.jpg, planodefundo.webp
identidade/               arte oficial recebida da marca (logos, plano de fundo e PDF de origem)
docs/referencias/         lp.png (referência desktop), mobilewireframe.png
identidadevisual.md       paleta, frases e links de origem da marca
```

Todos os componentes são Server Components, exceto dois `'use client'`: `VideoPlayer.tsx`, que controla o autoplay mudo e a passagem para o som, e `ThemeToggle.tsx`, que precisa de `localStorage` e de um handler de clique.

A página é composta por duas telas e um separador: `Hero` (logo, headline e vídeo) ocupa uma tela de celular inteira, `Separator` reusa a rota tracejada do `ShippingRoute`, onde o pacote viaja de um pino ao outro e é entregue, para marcar a virada, e `CTASection` fecha com "Comece agora", o botão do grupo ao vivo, os cartões de atendimento, site e aplicativo (`ContactLinks`) e, por fim, a descrição e os selos. Quem faz a primeira tela caber é `.hero-video` (`globals.css`): a largura do quadro 9:16 é calculada a partir da altura disponível, então em celular baixo o vídeo encolhe em vez de empurrar a headline para fora.

Logo e headline andam lado a lado em qualquer largura: empilhados no celular, os dois custavam a altura do logo mais o intervalo, e essa altura vale mais no vídeo. O que muda por breakpoint é o resto — no celular o selo EUA → Brasil não aparece, e a partir de `lg` ele abre a página centralizado no topo enquanto a linha do logo com a headline ocupa uma coluna larga contra a do vídeo.

## Trocando o vídeo

O arquivo vive em `public/como-funciona.mp4` e é servido pela Vercel, junto do resto dos assets estáticos. Não há YouTube nem player de terceiros: nenhuma requisição sai do domínio, antes ou depois de o vídeo tocar.

Ele **começa sozinho** quando a página abre, e tenta começar **com som**: na montagem o mudo é retirado e o `play()` é refeito. O normal é o navegador recusar — autoplay com áudio exige gesto do usuário —, e aí o mudo volta na hora, sem interromper a reprodução. Onde o som passa (Chrome com engajamento alto no domínio, permissão de áudio concedida ao site), o visitante já entra ouvindo e com os controles à mostra.

Quando o som não passa, um selo "Ativar som" cobre o quadro inteiro; o clique tira o mudo, volta ao começo e entrega os controles nativos. Com `prefers-reduced-motion: reduce` o autoplay não acontece: o quadro fica no poster, parado, já com os controles à mostra.

Para trocar, exporte em 9:16 (o `<video>` usa `object-cover` e corta o que sobrar) e comprima antes de commitar:

```bash
ffmpeg -i original.MOV -vf "scale=720:1280:flags=lanczos" \
  -c:v libx264 -profile:v high -pix_fmt yuv420p -preset slow -crf 32 \
  -movflags +faststart -c:a aac -b:a 64k -ac 1 public/como-funciona.mp4
```

Os números não são arbitrários. **720x1280** porque a moldura exibe no máximo 22rem (~352px), o que dá 704px numa tela 2x — acima disso é peso que ninguém vê. **CRF 32** foi comparado quadro a quadro contra 27 e 30 no tamanho de exibição, sem diferença visível, e é o que leva os 64 MB do original para 8,6 MB. **`+faststart`** põe o índice no começo do arquivo, senão o autoplay espera o download inteiro. **Áudio mono em 64k** porque é voz, e economiza 1,3 MB em 2min41.

Como o vídeo autoplaya, cada visitante baixa o arquivo inteiro — é o custo de banda da página. Vale acompanhar o uso do projeto na Vercel se a landing entrar em campanha paga.

Trocando o arquivo, regere também o poster (`public/video-poster.jpg`), que é o que aparece antes do primeiro quadro e no modo reduced-motion:

```bash
ffmpeg -i public/como-funciona.mp4 -ss 3 -frames:v 1 -q:v 3 public/video-poster.jpg
```

## Tema claro e escuro

A página **abre sempre no claro**, inclusive quando o sistema está no escuro. Um botão discreto no canto superior direito alterna os temas, e a escolha fica no `localStorage`.

Peças envolvidas:

| Arquivo | Papel |
|---|---|
| [`src/lib/theme.ts`](src/lib/theme.ts) | Contrato compartilhado: tema padrão, chave do storage, cor da barra do browser e o script de inicialização. Módulo neutro de propósito — constantes importadas de um módulo `'use client'` chegam ao servidor como referência, não como valor. |
| [`src/app/layout.tsx`](src/app/layout.tsx) | Renderiza `<html data-theme="light">` e injeta o script no `<head>`, que aplica o tema salvo **antes da primeira pintura** (sem piscada). |
| [`src/components/ThemeToggle.tsx`](src/components/ThemeToggle.tsx) | O botão: troca o atributo, grava a escolha e acerta a `theme-color`. |

Em [`src/app/globals.css`](src/app/globals.css) as cores fixas da marca ficam num bloco `@theme`, e os **papéis semânticos** — `surface`, `ink`, `ink-muted`, `ink-subtle`, `accent`, `hairline`… — num `@theme inline` que aponta para variáveis redefinidas em `:root[data-theme='dark']`.

Na prática: os componentes usam `text-ink`, `bg-surface`, `text-accent` e nunca uma cor crua, então nenhuma classe `dark:` é necessária. Para ajustar um tema, mexa só nos valores em `:root` e no bloco `[data-theme='dark']` correspondente.

A variante `dark:` do Tailwind foi redefinida para ler o atributo (`@custom-variant dark ([data-theme='dark'] &)`) e é usada só no logo, que precisa trocar de arquivo. As duas artes ficam no HTML e o CSS mostra a do tema em uso.

Só a clara recebe `preload` (o `priority` do `next/image` foi deprecado no Next 16). A escura fica no `loading="lazy"` padrão e, escondida por `display:none`, nem chega a ser baixada — é o que a doc do `next/image` recomenda para este padrão, já que pré-carregar as duas baixaria as duas. O `fetchPriority="high"` nela é o que acelera o caso em que ela é a visível. A arte de fundo é `eager` mas **não** entra no preload: decorativa, não deve disputar banda com o logo, que é o elemento de LCP.

Sem JavaScript o botão some (`<noscript>`) e a página fica no claro.

### Arte de fundo

`public/planodefundo.webp` — 3344×1882, 322 KB, derivado de `identidade/planodefundo-origem.png` (1672×941).

A arte já vem da marca com a faixa tonal cheia (62–255, 192 níveis), então **não leva nenhum realce**: nem em CSS, nem assado no arquivo. Uma versão anterior era lavada (usava 87 dos 255 níveis) e precisava de um par `brightness(0.7) contrast(2.75)`; se um dia entrar outra arte assim, o realce vai no arquivo e não em CSS — aplicado em CSS ele multiplica por 2,75 os degraus que a ampliação do navegador cria, e é isso que serrilha. Em `.background-art` fica só o ajuste de cor por tema (`saturate`, e `invert`/`hue-rotate` no escuro), que não amplifica artefato.

O `sizes` do componente não é `100vw`. Em tela vertical o `object-cover` escala pela **altura**, então `100vw` fazia o navegador pedir um candidato 3,8× menor que o necessário num celular. Com `(max-aspect-ratio: 1672/941) 178vh, 100vw` a largura pedida passa a ser a que cobre a altura: no celular a 3× a ampliação cai de 3,75× para 1,35×, e num notebook Retina a imagem passa a ser reduzida (0,85×) em vez de ampliada.

Para regerar a partir de um novo arquivo da marca:

```python
from PIL import Image
src = Image.open('identidade/planodefundo-origem.png').convert('RGB')
src.resize((src.width*2, src.height*2), Image.LANCZOS).save(
    'public/planodefundo.webp', quality=90, method=6)
```

A ampliação Lanczos 2× não inventa detalhe, mas evita que o navegador amplie 2,7× em tempo real com um filtro pior. Se a arte trocar de proporção, ajuste o `1672/941` no `sizes` de `BackgroundArt.tsx`.

> Ao trocar a arte mantendo o mesmo nome de arquivo, apague `.next/dev/cache/images` — o otimizador do `next dev` guarda a saída por URL e continua servindo a imagem antiga. Em produção não acontece: cada build parte do zero.

### Contraste

Todos os textos passam em WCAG AA nos dois temas. Depois da migração para a paleta Canvas, os papéis semânticos medem, sobre `--surface`: no claro `ink` 9,3:1, `ink-muted` 6,4:1, `ink-subtle` 6,6:1 e `accent` 4,9:1; no escuro 14,2:1, 11,7:1, 6,6:1 e 6,9:1. Medido no navegador contra o pior pixel de fundo real (a arte passa por baixo e escurece o creme), o mínimo é 4,67:1 no claro — o link do rodapé — e 6,55:1 no escuro. Os botões de WhatsApp ficam em 5,04:1.

A medição está em `audit.py` (scratchpad da sessão): para cada elemento ele torna os glifos transparentes e esconde os filhos decorativos, fotografa a caixa e usa o **pior** pixel do fundo. Sem isso a amostra pega o próprio texto ou os tracejados e produz falso positivo — vale repetir esse cuidado se os valores de fundo forem mexidos de novo.

### Regerando os assets de marca

As artes em `public/` saem dos originais em `identidade/`. Ao substituir um logo lá, regere `public/logo/{light,dark}.png` mantendo a proporção atual (o conteúdo ocupa 523/600 da tela quadrada), que é o que preserva o tamanho óptico da marca no hero. Basta um PNG de 384px por tema: o `next/image` gera as demais densidades.

## Deploy

Hospedado na Vercel, conectado ao repositório: todo push na `main` publica em produção e cada branch ganha uma URL de preview. O build não precisa de configuração — a Vercel detecta o Next.js sozinha.

### Indexação

`isIndexable` (em [`src/config/site.ts`](src/config/site.ts)) libera buscadores **apenas** quando `NEXT_PUBLIC_SITE_URL` é exatamente o domínio definitivo. Fora disso, `robots.txt` responde `Disallow: /` e a metadata manda `noindex, nofollow`.

O padrão é fechado de propósito: uma URL provisória indexada vira conteúdo duplicado concorrendo com o domínio real depois, e não há como despublicar rápido do índice.

| Situação | `NEXT_PUBLIC_SITE_URL` | Resultado |
|---|---|---|
| Local e previews de branch | não definida | `noindex`, `Disallow: /` |
| Primeira versão no `*.vercel.app` | a URL do deploy | `noindex`, mas canonical e Open Graph corretos para quem abrir o link |
| Domínio no ar | `https://packtobrazil.com` | indexação liberada, `sitemap.xml` e agentes de IA incluídos |

Ao apontar o domínio definitivo, mude a variável na Vercel e **refaça o deploy** — `robots.txt` e a metadata são gerados no build.

## Leitura por crawlers e agentes

| Recurso | Para que serve |
|---|---|
| `/llms.txt` | Resumo do serviço, diferenciais, os 5 passos e canais oficiais. Formato [llmstxt.org](https://llmstxt.org). |
| `/llms-full.txt` | Guia de importação completo + FAQ, extraído do material oficial da marca. |
| JSON-LD na home | `Organization`, `WebSite`, `WebPage`, `Service` e `MobileApplication`, num único `@graph`. |
| `/robots.txt` | Libera o site para buscadores e, nominalmente, para agentes de IA (inclusive `Google-Extended` e `Applebot-Extended`, que só valem quando citados). |
| `/sitemap.xml`, `/manifest.webmanifest` | Descoberta e metadados de instalação. |

O texto dessas rotas vem de [`src/content/import-guide.ts`](src/content/import-guide.ts), transcrito do PDF `identidade/COMO FAZER SUA IMPORTAÇÃO.pdf`. **Ao atualizar o PDF, atualize esse arquivo** — é ele que alimenta `/llms.txt`, `/llms-full.txt` e a descrição do serviço no JSON-LD.
