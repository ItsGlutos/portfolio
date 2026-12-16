---
name: gutoexplorer — O Céu do Explorador
description: Portfólio de dados sob um céu noturno — instrumentos discretos, figuras anotadas e um azul de ação.
colors:
  noite-de-observacao: "#091522"
  noite-de-observacao-fundo: "#102339"
  grafite-de-carta: "#0f2032"
  grafite-de-carta-elevado: "#14293f"
  grafite-de-carta-alto: "#1a3350"
  grafite-de-carta-fundo: "#0a1725"
  tinta-de-carta: "#e9f1fc"
  tinta-de-carta-media: "#a8c0da"
  tinta-de-carta-fraca: "#7d97b3"
  azul-meridiano: "#2c77c6"
  azul-meridiano-claro: "#3a89da"
  azul-meridiano-fundo: "#22609c"
  ciano-estelar: "#55ceff"
  ciano-estelar-claro: "#8fe0ff"
  verde-de-sinal: "#7ee2a8"
  branco-de-acao: "#ffffff"
  linha-de-carta: "rgba(233, 241, 252, 0.1)"
  linha-de-carta-forte: "rgba(233, 241, 252, 0.18)"
  linha-de-sinal: "rgba(85, 206, 255, 0.26)"
typography:
  display:
    fontFamily: "Space Grotesk, Segoe UI, system-ui, sans-serif"
    fontSize: "clamp(2.5rem, 5.2vw, 4.125rem)"
    fontWeight: 500
    lineHeight: 1.04
    letterSpacing: "-0.035em"
  headline:
    fontFamily: "Space Grotesk, Segoe UI, system-ui, sans-serif"
    fontSize: "clamp(1.75rem, 2.6vw, 2.25rem)"
    fontWeight: 500
    lineHeight: 1.14
    letterSpacing: "-0.03em"
  title:
    fontFamily: "Space Grotesk, Segoe UI, system-ui, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 500
    lineHeight: 1.2
    letterSpacing: "-0.02em"
  lead:
    fontFamily: "Space Grotesk, Segoe UI, system-ui, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 400
    lineHeight: 1.55
    letterSpacing: "0em"
  body:
    fontFamily: "Space Grotesk, Segoe UI, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.62
    letterSpacing: "0em"
  label:
    fontFamily: "JetBrains Mono, Consolas, monospace"
    fontSize: "0.75rem"
    fontWeight: 400
    lineHeight: 1.4
    letterSpacing: "0.02em"
rounded:
  sm: "6px"
  control: "9px"
  card: "12px"
  panel: "16px"
  window: "20px"
spacing:
  s1: "4px"
  s2: "8px"
  s3: "12px"
  s4: "16px"
  s5: "20px"
  s6: "24px"
  s7: "32px"
  s8: "40px"
  s9: "48px"
  s10: "64px"
  s11: "80px"
components:
  button-primary:
    backgroundColor: "{colors.azul-meridiano}"
    textColor: "{colors.branco-de-acao}"
    rounded: "{rounded.control}"
    padding: "0 18px"
    height: "44px"
  button-primary-hover:
    backgroundColor: "{colors.azul-meridiano-claro}"
    textColor: "{colors.branco-de-acao}"
    rounded: "{rounded.control}"
    padding: "0 18px"
    height: "44px"
  button-primary-pressed:
    backgroundColor: "{colors.azul-meridiano-fundo}"
    textColor: "{colors.branco-de-acao}"
    rounded: "{rounded.control}"
    padding: "0 18px"
    height: "44px"
  button-ghost:
    backgroundColor: "{colors.grafite-de-carta}"
    textColor: "{colors.tinta-de-carta}"
    rounded: "{rounded.control}"
    padding: "0 18px"
    height: "44px"
  button-signal:
    backgroundColor: "rgba(85, 206, 255, 0.1)"
    textColor: "{colors.ciano-estelar-claro}"
    rounded: "{rounded.control}"
    padding: "0 14px"
    height: "40px"
  tag:
    backgroundColor: "{colors.grafite-de-carta-fundo}"
    textColor: "{colors.tinta-de-carta-media}"
    rounded: "{rounded.sm}"
    padding: "4px 8px"
  nav-link:
    backgroundColor: "transparent"
    textColor: "{colors.tinta-de-carta-media}"
    rounded: "{rounded.control}"
    padding: "0 12px"
    height: "36px"
  segmented-control:
    backgroundColor: "{colors.grafite-de-carta-fundo}"
    textColor: "{colors.tinta-de-carta-media}"
    rounded: "{rounded.control}"
    padding: "3px"
  card-project:
    backgroundColor: "{colors.grafite-de-carta}"
    textColor: "{colors.tinta-de-carta}"
    rounded: "{rounded.panel}"
    padding: "24px"
  plate-portrait:
    backgroundColor: "{colors.grafite-de-carta}"
    textColor: "{colors.tinta-de-carta}"
    rounded: "{rounded.window}"
    padding: "12px"
---

# Design System: gutoexplorer — O Céu do Explorador

## Overview

**Creative North Star: "O Céu do Explorador"**

O tema implementado chama-se "Céu Estrelado"; este documento dá a ele a direção de arte que o sustenta — o céu do explorador. O sistema é um mapa celeste pessoal desenhado sobre uma noite viva. O céu — gradiente azul-noite, estrelas determinísticas, uma estrela cadente rara, a constelação do morcego — é o palco; a interface é o instrumento de observação. Por isso ela se comporta como uma prancha astronômica: figuras numeradas (`Fig. 01 — marca pessoal`), legendas em mono, cantos marcados, anéis orbitais, hairlines de 1px no lugar de molduras pesadas. Nada decora: cada linha, ponto e etiqueta mede ou localiza alguma coisa.

O clima é **noite viva, instrumento calmo**. O fundo se move (cintilação, deriva lenta, cadente ocasional), mas os controles não competem com ele: superfícies planas em repouso, luz só na borda superior, hover por tom. A densidade é generosa, porém instrumentada — container largo, medidas de leitura em `ch`, muito espaço entre seções e réguas finas separando assuntos. A tipografia é geométrica e sóbria; o mono aparece apenas onde há número, índice ou legenda.

A rejeição confirmada é **cyberpunk e HUD de ficção científica**: nada de neon, scanlines, verde de terminal, molduras de scanner ou tipografia de ficção científica. O céu pode ser poético; o instrumento não.

**Key Characteristics:**
- Um único azul de ação e um único celeste de sinal; o resto é rampa noturna.
- Superfícies azul-noite, nunca preto puro; texto em três papéis fixos.
- Hairlines de 1px, raios de 6–20px e círculos reservados a órbitas e halos.
- Space Grotesk para tudo; JetBrains Mono só para figuras, anos e contadores.
- Movimento com uma curva só (`cubic-bezier(0.22, 1, 0.36, 1)`), revelação e céu; reduced motion desliga tudo.
- Luz em vez de brilho: sombra difusa para pranchas flutuantes, `inset` superior para controles.

## Colors

Uma noite de dois azuis: a rampa azul-noite sustenta quase toda a tela, o azul meridiano marca a ação e o ciano estelar marca o sinal — a diferença entre os dois é o que mantém o sistema legível.

### Primary
- **Azul Meridiano** (`#2c77c6`): a cor de ação. Preenche apenas o CTA primário, o link de pular para o conteúdo e o anel de foco padrão. No hover sobe para `#3a89da`; pressionado desce para `#22609c`. Nunca é usada como decoração de fundo.

### Secondary
- **Ciano Estelar** (`#55ceff`): a cor de sinal, não de ação. Aparece em sublinhado de navegação ativa, linhas de órbita, pontos de status, realces de figura, bordas de hover e no CTA secundário de projeto (`#8fe0ff` no texto). Preenchimentos decorativos ficam no máximo em `rgba(85, 206, 255, 0.1)` (`--signal-soft`); a órbita tracejada usa `--signal-dash` (0.14) e o hover do CTA de projeto, `--signal-wash` (0.16).
- **Verde de Sinal** (`#7ee2a8`): exclusivamente status positivo — o ponto "Disponível" do header, o selo "ao vivo" e o estado de vídeo publicado. Nunca é cor de ação nem de destaque editorial.

### Neutral
- **Noite de Observação** (`#091522`): topo do céu e fundo mais profundo da página; base do gradiente noturno.
- **Noite de Observação Fundo** (`#102339`): base do gradiente do céu, atrás da rampa de superfícies.
- **Grafite de Carta** (`#0f2032`): superfície padrão de cartões, painéis, barra do header e citação.
- **Grafite de Carta Elevado** (`#14293f`): hover de cartão e segundo plano de controles.
- **Grafite de Carta Alto** (`#1a3350`): estado selecionado de segmentos e abas.
- **Grafite de Carta Fundo** (`#0a1725`): poços de mídia, tags e fundo de controles segmentados.
- **Tinta de Carta** (`#e9f1fc`): texto primário, títulos e ênfase.
- **Tinta de Carta Média** (`#a8c0da`): corpo secundário, descrições e links de repouso.
- **Tinta de Carta Fraca** (`#7d97b3`): legendas, metadados, anos e texto auxiliar.
- **Linha de Carta** (`rgba(233, 241, 252, 0.1)`): hairline padrão de separação e borda.
- **Linha de Carta Forte** (`rgba(233, 241, 252, 0.18)`): borda de controle e divisor de ênfase.
- **Linha de Sinal** (`rgba(85, 206, 255, 0.26)`): órbita, halo e borda de CTA de projeto.
- **Véu de Selo** (`rgba(9, 21, 34, 0.86)`): fundo de selo sobre o poço de mídia; compõe com o piso noturno `#091522` em vez de afundar abaixo dele.
- **Marca d'Água** (`rgba(233, 241, 252, 0.035)`): número fantasma atrás da arte do projeto; decorativo e sempre `aria-hidden`.

### Named Rules
**The Two Blues Rule.** Azul Meridiano age; Ciano Estelar sinaliza. Um botão primário nunca é celeste e uma órbita nunca é azul de ação.

**The Night Is Not Black Rule.** O fundo mais escuro é `#091522`. Preto puro (`#000`) só existe dentro do quadro de vídeo, onde é conteúdo, não interface.

**The Ten Percent Rule.** Azul Meridiano ocupa menos de 10% de qualquer tela. A raridade é o que faz o CTA ser encontrado.

## Typography

**Display Font:** Space Grotesk (com Segoe UI e system-ui)
**Body Font:** Space Grotesk (mesma família, 400/500)
**Label/Mono Font:** JetBrains Mono (com Consolas)

**Character:** Space Grotesk dá à interface um ar geométrico e técnico sem virar terminal; o JetBrains Mono entra como anotação de prancha — índice, ano, contador, legenda de figura. A hierarquia é construída por tamanho e peso (400/500), não por caixa alta.

### Hierarchy
- **Display** (500, `clamp(2.5rem, 5.2vw, 4.125rem)`, 1.04, `-0.035em`): título do hero, em três linhas curtas; acima de 1440px cresce até 200px.
- **Headline** (500, `clamp(1.75rem, 2.6vw, 2.25rem)`, 1.14, `-0.03em`): título de seção e painel de contato.
- **Title** (500, 1.25rem, 1.2, `-0.02em`): nome de projeto, citação e subtítulo de cartão.
- **Lead** (400, 1.125rem, 1.55): primeiro parágrafo do Sobre e introdução do hero; máximo de 46ch.
- **Body** (400, 1rem, 1.62): texto corrido em Tinta de Carta Média, com medida de 58–72ch.
- **Label** (400, 0.75rem, `0.02em`, mono): figuras, anos, contadores, legendas e índices. Caixa alta só em kicker mono de até 12px com `0.08em`.

### Named Rules
**The Figure Rule.** Mono só aparece onde há figura, número ou legenda de prancha. Parágrafo, título e botão são sempre Space Grotesk.

**The No All-Caps Rule.** Texto de leitura nunca sobe para caixa alta. A única exceção é o kicker mono de 10–12px com `letter-spacing: 0.08em`.

**The Measure Rule.** O container pode chegar a 3600px; a linha de leitura nunca passa de ~72ch. Em telas de 2560px+ o corpo sobe um degrau, a medida em `ch` não.

## Layout

O layout é uma prancha larga e centralizada: container de `clamp(1240px, 94vw, 3600px)`, gutters de `clamp(20px, 4vw, 40px)` (48–96px a partir de 1440px) e uma grade de espaço de 4px em onze passos (`--s-1` a `--s-11`). Seções respiram com `padding-block: clamp(72px, 8vw, 112px)` — até 224px em telas grandes — e são separadas por uma hairline de 1px, nunca por caixas.

A grade do hero é `1fr 460px` (retrato à direita) e colapsa para uma coluna em 960px. Projetos formam um catálogo vertical em três pesos: pranchas largas de duas colunas para os produtos publicados (poço de mídia com halo e selo à esquerda, texto à direita), faixas de leitura em três colunas (arte, texto, ação) para as publicações e cartões compactos em grade de duas colunas para os cases privados. O Sobre mantém texto e coluna lateral sticky até 960px.

Breakpoints observados: `480`, `600`, `680` (menu mobile e catálogo em coluna única), `780` (menu mobile), `860`/`900` (pranchas e cases privados empilham), `960` (colunas empilham), `1020` (ação da faixa de leitura desce para o rodapé), `1080` (hero encolhe), `1440` (container e tipografia sobem), `1920`/`2560`/`3200` (degraus de texto para 4K). Alvos de toque têm 44px de altura mínima em qualquer ponteiro grosso; em `≤680px` viram 48px.

### Named Rules
**The Instrumented Margin Rule.** Espaço em branco é parte do instrumento: entre seções há régua; entre blocos, 24–56px; dentro de cartões, 24–40px. Nunca se aperta o texto para caber uma moldura.

**The Reading Stays Narrow Rule.** A página pode ocupar 94vw; o parágrafo, não. Medidas em `ch` sobrevivem a todos os breakpoints.

## Elevation & Depth

O sistema usa **luz, não brilho**. As superfícies são planas em repouso; a profundidade vem de três recursos: a rampa de grafite (cada nível sobe um tom), hairlines que revelam camadas e uma única sombra difusa para pranchas que flutuam sobre o céu. A luz principal é sempre superior: `inset 0 1px 0 rgba(255, 255, 255, 0.1)` coroa botões e segmentos selecionados, como luz de mesa sobre papel.

### Shadow Vocabulary
- **Prancha flutuante** (`box-shadow: 0 24px 48px -32px rgba(0, 0, 0, 0.9)`): retrato do hero e painel de contato — objetos grandes que precisam descolar do céu.
- **Luz de topo** (`box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.1)`): botão primário, segmento selecionado, superfícies elevadas.
- **Sombra de ícone** (`box-shadow: 0 30px 60px -30px rgba(0, 0, 0, 0.9)`): ícone 3D dos produtos publicados (PagFlow e Frete Líquido) dentro do próprio poço de mídia.
- **Halo de órbita** (`border: 1px solid rgba(85, 206, 255, 0.26)`): anéis concêntricos ao redor do retrato e do ícone — profundidade por linha, não por sombra.

### Named Rules
**The Flat-At-Rest Rule.** Cartão, tag, botão fantasma e segmento não têm sombra em repouso. Sombra difusa é reservada a pranchas; o resto responde por tom e borda.

**The Light From Above Rule.** Qualquer brilho simulado vem da borda superior. Nunca há glow externo colorido em um controle.

## Shapes

A linguagem de forma é de instrumento: cantos suavemente arredondados, bordas de 1px e círculos geométricos. Os raios têm cinco degraus — 6px (tag, ícone interno), 9px (controle: botão, nav, segmento), 12px (cartão de nota), 16px (painel, cartão de projeto, barra do header) e 20px (janela: retrato e painel de contato). Nada é pill, exceto o polegar da scrollbar.

Círculos são reservados a funções de observação: órbitas ao redor do retrato, halo ao redor do ícone de projeto, pontos de status e o botão de play. O retrato carrega quatro cantos marcados (ticks de 10px com raio de 6px em um canto) que transformam a moldura em prancha. Linhas tracejadas aparecem só em estados secundários — a segunda órbita e o halo interno.

### Named Rules
**The Hairline Rule.** Separação é sempre 1px de `Linha de Carta` (ou `Linha de Carta Forte` quando o controle precisa de contorno). Borda de 2px+ só existe no foco.

**The Circle Means Observation Rule.** Nada vira círculo por decoração: se é redondo, é órbita, halo, status ou play.

## Components

### Buttons
- **Shape:** canto de controle (9px), altura mínima de 44px, padding lateral de 18px; a variante grande sobe para 48px e 22px.
- **Primary:** Azul Meridiano sobre branco, tipografia 13px/500, ícone de 16px, coroa de luz superior.
- **Hover / Focus:** hover clareia para `#3a89da`; pressionado escurece para `#22609c`; foco usa contorno de 2px na cor do texto com `offset: -4px` (o anel fica dentro do botão).
- **Ghost:** superfície Grafite de Carta com borda forte; hover sobe para Grafite Elevado e a borda ganha Linha de Sinal.
- **Signal CTA (projeto):** fundo `rgba(85, 206, 255, 0.1)`, texto Ciano Estelar Claro, borda de sinal; hover intensifica o fundo e leva a seta 3px à direita. Altura 40px no desktop, 44px no toque.

### Chips (tags)
- **Style:** fundo Grafite de Carta Fundo, borda de 1px de Linha de Carta, raio 6px, padding `4px 8px`, texto em Space Grotesk 12px e Tinta de Carta Média. O mono não entra aqui: tag é rótulo, não figura.
- **State:** estáticas; não são filtros. O filtro de projetos é um controle segmentado, não uma fileira de chips.

### Cards / Containers
- **Corner Style:** 16px para cartão de projeto e citação; 12px para nota do Sobre; 20px para painel de contato.
- **Background:** Grafite de Carta; hover sobe para Grafite Elevado. Poços de mídia usam Grafite Fundo com gradiente radial sutil de ciano.
- **Shadow Strategy:** planos em repouso; só as pranchas flutuantes recebem sombra (ver Elevação).
- **Border:** hairline de 1px, que sobe para Linha de Carta Forte no hover.
- **Internal Padding:** 24px padrão; 24–40px em cartões largos e 32–56px em telas grandes. O rodapé do cartão tem padding `12px 24px` e borda superior.

### Catálogo de Projetos
- **Organização:** catálogo vertical em três grupos com rótulos em mono (`Produtos publicados`, `Publicações`, `Cases privados`) e contagem derivada; grupos vazios somem com o filtro. A numeração 01–06 é estável porque vem da ordem original dos dados.
- **Pranchas (produtos publicados):** cartão de largura total em duas colunas — poço de mídia com halo orbital, ícone, selo, índice e marca d'água à esquerda; texto, leitura Gerencial/Técnica, tags e CTA à direita. Raio 16px.
- **Faixas de leitura (publicações):** faixa de três colunas (arte, texto, ação) com selo "Publicação", tempo de leitura e CTA "Ler no Medium". Abaixo de 1020px a ação desce para um rodapé da faixa; abaixo de 680px tudo empilha.
- **Cartões compactos (cases privados):** grade de duas colunas com faixa de arte no topo (índice, selo "Privado" com cadeado e marca d'água), texto e tags. Sem CTA falso; o rodapé registra a origem do case.
- **Interação:** sem scroll horizontal ou pinned. Os filtros recortam o catálogo em React, escondem grupos vazios e anunciam a contagem via `aria-live`. Alvos de toque de 44px em ponteiro grosso e telas até 680px.

### Inputs / Fields
Não existem campos de formulário no produto: o contato acontece por `mailto:` e links externos. Qualquer campo futuro deve nascer do mesmo vocabulário — superfície grafite, borda de 1px, raio 9px, foco de 2px em Ciano Estelar com `offset: 3px` — sem inventar uma segunda linguagem de formulário.

### Navigation
- **Desktop:** barra de 60px dentro de um header fixo de 76px, raio 16px, fundo Grafite de Carta a 70% com frost de `blur(16px) saturate(1.4)` só na barra, borda de 1px e luz de topo — sem refração nem filtro na página. Ao rolar a borda sobe para Linha de Carta Forte e o fundo para 80%; com o menu aberto o fundo fica mais opaco (88%). Sem suporte a `backdrop-filter` ou com transparência reduzida, o fundo vira Grafite de Carta sólido.
- **Links:** 36px de altura, 13px em Tinta de Carta Média; hover em Tinta de Carta com fundo `rgba(20, 41, 63, 0.55)`; ativo ganha sublinhado de 1px em Ciano Estelar a 5px da base, alinhado ao padding.
- **Status:** ponto verde de 5px + "Disponível" em mono de 12px, sem caixa alta.
- **Mobile:** abaixo de 780px a barra troca para ícone de menu; o painel é uma folha de 98% de opacidade com blur de 20px, links de 56px, borda de 1px e âncora de e-mail no rodapé. Fecha com Esc, clique fora, rotação para paisagem e devolve a rolagem exata.

### Segmented Control
- **Style:** trilho Grafite de Carta Fundo com padding de 3px e raio 9px; botões de 32px com raio 6px.
- **State:** repouso em Tinta de Carta Média; selecionado sobe para Grafite de Carta Alto, texto em Tinta de Carta/500 e luz de topo; contadores em mono com `tabular-nums`. No toque, os botões vão a 44px e o trilho ocupa a largura toda.

### Signature — A Prancha
O retrato do hero é a própria marca: `figure` com raio 20px, padding de 12px, borda forte e sombra de prancha. Em cima, `Fig. 01 — marca pessoal` e o ano em mono; embaixo, a assinatura da marca e "Portfólio / 2026". Quatro cantos marcados, duas órbitas concêntricas (uma sólida, uma tracejada) e o tilt de 3D no ponteiro completam a leitura de instrumento. A prancha não pulsa, não brilha e não flutua em loop.

### Signature — Céu e Constelação
O céu é um canvas fixo e determinístico (semente `20261104`, 25 fps, pausa com a aba oculta) em azul `#6FA8F0`, `#8FC2FF`, `#5B8FC9`, `#A9CCFF`, `#4E7FB8`. O ponteiro vira mais uma estrela e liga constelações de proximidade; a estrela cadente é rara (8–13s na primeira, 34–76s depois, 18% de chance de par). A constelação do morcego entra desenhada por traço quando aparece e fica parada — o movimento é do céu, não da figura.

## Do's and Don'ts

### Do:
- **Do** usar Azul Meridiano só em ação e Ciano Estelar só em sinal; mantenha a separação em qualquer componente novo.
- **Do** tintar toda superfície de azul-noite; o nível mais escuro é `#091522` e o mais alto é `#1a3350`.
- **Do** separar blocos com hairline de 1px e raio de 6–20px; nada de molduras grossas ou sombras em repouso.
- **Do** reservar JetBrains Mono para figura, número, ano e contador, com `font-variant-numeric: tabular-nums` onde há alinhamento.
- **Do** manter 44px de alvo de toque e foco visível de 2px em Ciano Estelar com `offset: 3px`.
- **Do** usar uma única curva de movimento (`cubic-bezier(0.22, 1, 0.36, 1)`) e desligar animações em `prefers-reduced-motion`.
- **Do** deixar o céu determinístico e discreto: estrelas pequenas, cadente rara, constelação parada.

### Don't:
- **Don't** introduzir neon, scanlines, HUD de ficção científica, verde de terminal ou tipografia de ficção científica — é a anti-referência confirmada do mundo.
- **Don't** usar gradientes roxo-azul de SaaS, glassmorphism decorativo ou cartões flutuantes sem função.
- **Don't** preencher áreas grandes com Ciano Estelar nem usar o celeste como cor de botão primário.
- **Don't** usar preto puro como fundo de interface; preto só dentro do quadro de vídeo.
- **Don't** colocar texto em gradiente, corpo em caixa alta ou mono em parágrafo.
- **Don't** adicionar sombra a cartões, tags ou segmentos em repouso; profundidade é tom, hairline e, no máximo, luz de topo.
- **Don't** inventar campos de formulário, ícones de biblioteca ou um segundo sistema de raios; qualquer adição nasce dos tokens existentes.
