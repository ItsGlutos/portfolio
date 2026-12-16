# gutoexplorer — portfólio

Este é o site do **gutoexplorer**, meu portfólio. Sou **Gustavo Pinheiro**, profissional de dados com foco em análise, melhoria de processos e apoio à decisão. Na página apresento minha trajetória, seis trabalhos — dois produtos publicados, dois artigos publicados no Medium e dois cases privados — e meus canais de contato. O primeiro projeto em destaque é o **PagFlow**, apresentado em duas leituras.

Para o tema, escolhi o **Céu Estrelado**: gradiente noturno, estrelas em canvas, um azul de ação (`--accent`) e um azul celeste de marca (`--celeste`).

**Stack:** Next.js 16 (App Router) · React 19 · TypeScript · export estático. Todo o código do site vive em [`web/`](web/README.md).

![Prévia do site](docs/react/preview-next-1440.png)

## Rodar

```bash
cd web
npm install
npm run dev      # http://localhost:3000
```

```bash
npm run build      # export estático em web/out
npm run preview    # serve web/out em http://localhost:4173
npm run typecheck  # tsc --noEmit
npm run lint       # oxlint
```

O site não abre por duplo clique (`file://`): há build, rotas com HTML próprio e hidratação.

## Estrutura

```
web/                          o site (Next.js + React + TypeScript)
  app/                        layout, metadata/JSON-LD, home, 404, sitemap, robots, manifest, OG image
  app/globals.css             tokens e CSS do site
  components/                 layout, seções, projetos, UI, céu e movimento
  content/                    profile.ts · projects.ts (fonte única do conteúdo)
  lib/                        starfield, hooks, asset (basePath), URL do site
  public/assets/              marca e ícone do PagFlow
  scripts/build-pages.mjs     build da prévia do GitHub Pages
  DEPLOY.md                   passo a passo de GitHub Pages e Vercel
docs/react/                   estudo da migração, resultado e prévias
tools/
  serve_out.py                serve web/out (simula a subpasta do Pages com --base)
  qa_next.py                  QA do export: filtro, menu, âncoras, metas
  a11y_next.py                axe-core na home
  vitals_next.py              FCP, LCP, CLS, TBT e peso transferido
  mobile_audit.py             auditoria mobile: rolagem horizontal, alvos < 44 px e capturas
.github/workflows/pages.yml   prévia do site no GitHub Pages
```

## O que editar

1. **Conteúdo** — `web/content/profile.ts` (nome, contato, fatos, ferramentas) e `web/content/projects.ts` (projetos, tags, categorias e anos). Os contadores do filtro são derivados do array, não digitados à mão.
2. **Textos das seções** — `web/components/sections/` (Hero, About, Projects, Contact). Meu nome de marca é `gutoexplorer`; o retrato é a logo.
3. **Visual** — tokens e CSS em `web/app/globals.css`. As fontes (Space Grotesk e JetBrains Mono, WOFF2 com subset) ficam em `web/lib/fonts/`.
4. **Céu e movimento** — `web/lib/starfield.ts` (semente fixa, 25 fps, constelação, estrela cadente) e `web/components/motion/` (Lenis sob demanda).

## Como me posiciono e escrevo o conteúdo

- Sou **profissional de dados com perfil analítico**, não desenvolvedor de software por profissão. Programação, automação e BI são instrumentos a serviço da análise e da melhoria de processos.
- O foco editorial é entender o problema, ouvir quem executa a rotina, investigar indicadores e apoiar decisões. Evito adjetivos genéricos como “inovador”, “visionário” ou “especialista”.
- **Não invento métricas.** Não há números confirmados de economia de tempo, redução de custos, produtividade ou adoção. Descrevo resultados como objetivos ou mudanças observadas, não como ganhos mensurados.
- **Separo minha contribuição individual do trabalho coletivo.** No caso das metas de entrega, o estudo técnico e a validação foram conduzidos pelo Planejamento de Transporte; eu identifiquei o problema, ouvi as transportadoras e encaminhei a investigação.
- **Projetos corporativos são confidenciais.** Não publico código, dados, capturas ou detalhes internos sem autorização. Uso versões anonimizadas ou dados fictícios.
- **PagFlow:** o relato é de processamento local, sem coleta externa ou transmissão de dados da empresa. Isso descreve a arquitetura declarada; não é certificação jurídica, auditoria de segurança ou garantia de conformidade integral com a LGPD.
- **Artigo no Medium:** o cartão resume o texto fixado no meu perfil (`@glutox`). O relato é de primeira pessoa, e os números citados nele (três horas por dia de ETL manual → 30 a 40 minutos) são a minha conta, não uma métrica auditada. Não nomeio a empresa no artigo — ele diz apenas “a maior distribuidora de medicamentos do país”; mantenho assim no site.
- **Trajetória:** Novitá Restaurantes (2024), SC Distribuição (2024–2026) e atuação atual em Qualidade. O título formal, a empresa vinculada à função em Qualidade e a data de início ainda não estão confirmados; não quero que sejam inferidos em currículos ou textos públicos.
- **Idiomas e formação:** Tecnólogo em Ciência de Dados pela UNICID, em andamento; Português nativo, Inglês intermediário e Mandarim iniciante.

## Case PagFlow

O PagFlow é um app desktop em PyQt6 que consolida extratos de pagamento do SAP em um único `.xlsx`. No site ele aparece como cartão em destaque na home; o produto, o download e os detalhes ficam no site oficial, em <https://pagflow-coral.vercel.app/>.

O cartão traz **duas leituras** do mesmo case, escolhidas por abas: **Gerencial** (padrão), para recrutadores e quem não é técnico, e **Técnica**, para desenvolvedores e analistas. A troca muda texto e tags no próprio cartão, sem sair da home; a última escolha fica em `localStorage` (`pagflow:view`) e os dois textos permanecem no HTML — o inativo só é escondido visualmente, para SEO e para a altura não pular. A copy das duas visões vive em `views`, em `web/content/projects.ts`.

Como o app é privado, o código-fonte do PyQt não está neste repositório.

## Acessibilidade e desempenho

- Confiro o contraste de texto contra os fundos do tema e mantenho foco visível em todos os controles.
- `prefers-reduced-motion`: conteúdo sem animação de entrada, inclinação do retrato, estrela cadente e cintilação desligados; a constelação aparece desenhada e parada.
- Alvos de toque de 44 px; o menu mobile fecha com `Esc`, prende o foco no painel e devolve a rolagem exata no iOS.
- Céu com semente fixa (`20261104`), 25 fps, pausado com a aba oculta, sem dependências externas.
- Lenis entra por `import()` dinâmico e não roda com reduced motion nem em telas de toque.
- Resultado medido: axe sem violação grave/crítica e CLS ≈ 0 no export estático; LCP e TBT variam com o servidor de prévia.

## Testes

Com o export servido (`python tools/serve_out.py 4300`):

```bash
python tools/qa_next.py      # filtro, contagens, menu, Esc/foco/inert, âncoras, reduced motion, metas
python tools/a11y_next.py    # axe-core (WCAG 2.1 AA + best practices) na home
python tools/vitals_next.py  # FCP, LCP, CLS, TBT e peso transferido
python tools/mobile_audit.py --sections  # rolagem horizontal, alvos < 44 px e capturas
```

Para conferir o deploy publicado (CSS, fontes, canvas e console limpos):

```bash
python tools/probe_pages_live.py https://itsglutos.github.io/portfolio/
```

## Publicar

Tenho dois destinos, com papéis diferentes — o passo a passo completo está em [`web/DEPLOY.md`](web/DEPLOY.md):

- **GitHub Pages — prévia para visualização.** O workflow `.github/workflows/pages.yml` compila com `npm run build:pages` (basePath `/portfolio`, `noindex`, `.nojekyll`) e publica em <https://itsglutos.github.io/portfolio/>. Em **Settings → Pages → Source**, uso **GitHub Actions**. Se eu renomear o repositório, a URL muda e o Pages **não** recompila sozinho: rodo o workflow em **Actions → Run workflow** (detalhes em [`web/DEPLOY.md`](web/DEPLOY.md)).
- **Vercel — site de verdade.** Importo o repositório com **Root Directory = `web`**; o Next.js é detectado e o `web/vercel.json` cuida de headers, cache e `trailingSlash`. Com domínio próprio, defino `NEXT_PUBLIC_SITE_URL` e refaço o deploy. Import de produção sai indexável; previews da Vercel saem `noindex`.

## Notas

- O céu não é uma imagem: ele se redimensiona com a janela e adapta a densidade (~1 estrela a cada 4.500 px², teto de 140).
- A estrela cadente é rara de propósito: a primeira passa depois de 8–13 s, as seguintes a cada 34–76 s (18% de chance de uma segunda logo atrás). As constantes ficam em `web/lib/starfield.ts`.
- Estudo da migração: [`docs/react/PLANO-REACT.md`](docs/react/PLANO-REACT.md) · resultado: [`docs/react/RESULTADO.md`](docs/react/RESULTADO.md).
