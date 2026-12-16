# Product

<!-- impeccable:product-schema 1 -->

<!-- Origem: registro derivado da evidência do repositório (README.md, web/content/*.ts, web/components/sections/*, web/README.md) por um subagente, sem entrevista ao vivo. Trate como hipótese confirmável, não como aprovação do Gustavo. Nenhuma decisão visual é registrada aqui. -->

## Platform

web

## Users

- **Recrutadores e líderes de contratação** avaliando Gustavo Pinheiro para posições de análise de dados, BI e melhoria de processos. Chegam em busca de trajetória, repertório de projetos e um caminho claro de contato; precisam entender o posicionamento em poucos minutos.
- **Profissionais técnicos e colegas de dados** (analistas, desenvolvedores, pessoas de logística e qualidade) que querem examinar os cases com profundidade, ler a leitura técnica do PagFlow e os artigos publicados.
- **Pessoas que não são técnicas**, incluindo gestores e parceiros de área, que precisam da leitura gerencial antes de qualquer detalhe de implementação.

## Product Purpose

Portfólio pessoal de **Gustavo Pinheiro** (marca **gutoexplorer**), profissional de dados com foco em análise, melhoria de processos e apoio à decisão. O site apresenta a trajetória, seis trabalhos — dois produtos publicados (PagFlow e Frete Líquido), dois artigos publicados no Medium e dois cases privados — e os canais de contato. O primeiro destaque é o **PagFlow**, apresentado em duas leituras do mesmo case: gerencial (padrão) e técnica.

Sucesso significa que quem chega entende o posicionamento — análise antes da ferramenta, pessoas antes da automação — e encontra um caminho direto para conversar. A página não é uma vitrine de desenvolvimento de software; é uma apresentação de raciocínio analítico e de trabalhos reais.

## Positioning

Gustavo não se posiciona como desenvolvedor de software por profissão: programação, automação e BI são instrumentos a serviço da análise e da melhoria de processos. O diferencial é o método — entender o problema, ouvir quem executa a rotina, investigar indicadores e só então propor solução — somado a compromissos verificáveis de honestidade: não inventar métricas, separar contribuição individual de trabalho coletivo e preservar a confidencialidade de projetos corporativos.

## Operating Context

- Público principal em **português do Brasil**; o conteúdo é escrito e revisado nessa voz.
- Avaliação típica em desktop e mobile, muitas vezes por link enviado em processo seletivo ou conversa profissional.
- Os cases corporativos são privados: o site usa versões anonimizadas, dados fictícios ou apenas descrições de objetivo, sem código, dados internos ou capturas sem autorização.
- O PagFlow tem site oficial próprio; o cartão na home resume o case e aponta para lá. O app é privado e seu código PyQt não está no repositório.
- O Frete Líquido tem site publicado próprio.
- Publicação em dois destinos: **GitHub Pages** como prévia de visualização (subpasta `/portfolio`, `noindex`) e **Vercel** como site de verdade; o export é estático.

## Capabilities and Constraints

- Site único em **Next.js 16 (App Router), React 19, TypeScript, export estático**; todo o código vive em `web/`.
- Conteúdo é fonte única e tipada: `web/content/profile.ts` (nome, contato, fatos, ferramentas) e `web/content/projects.ts` (projetos, tags, categorias, anos, duas leituras do PagFlow). Contadores do filtro são derivados do array.
- Sem backend, sem coleta de dados de visitantes e sem telemetria no site.
- O tema "Céu Estrelado" é uma escolha declarada do autor (gradiente noturno, estrelas em canvas, azul de ação e azul celeste de marca); a decisão visual detalhada pertence a DESIGN.md, não a este registro.
- O título formal na frente de Qualidade, a empresa vinculada a essa função e a data de início **não estão confirmados** e não devem ser inferidos em currículos ou textos públicos.
- O domínio de produção ainda não está definido (`NEXT_PUBLIC_SITE_URL`); a URL da Vercel é o fallback.
- O caminho de construção de novas superfícies (comp-first ou code-first) não foi registrado; não há geração de imagem disponível nesta sessão.

## Brand Commitments

- Nome pessoal: **Gustavo Pinheiro**. Marca: **gutoexplorer**, grafada como "guto" + "explorer".
- Papel declarado: **Profissional de dados**; assinatura: "Análise de dados · Processos · Automação".
- Voz em primeira pessoa, direta e sóbria; evita adjetivos genéricos como "inovador", "visionário" ou "especialista".
- Compromisso editorial: não inventar métricas; descrever resultados como objetivos ou mudanças observadas, não como ganhos medidos.
- O retrato do hero é a própria logo da marca; não há foto pessoal publicada.
- Localização pública: Cajamar, SP · Brasil.

## Evidence on Hand

- Seis trabalhos reais: PagFlow (case em destaque, site oficial), Frete Líquido (produto publicado, site próprio), dois artigos no Medium sob `@glutox` e dois cases privados (Gestão de KPI e Rotina Financeira).
- Ativos de marca e projeto em `web/public/assets/brand/` e `web/public/assets/projects/` (logos e ícones).
- Capturas e prévias em `docs/react/` e `demo/` (material local, fora do build público quando indicado).
- Ferramentas de QA no repositório: `tools/a11y_next.py` (axe-core), `tools/qa_next.py`, `tools/vitals_next.py`, `tools/mobile_audit.py`, `tools/probe_pages_live.py`.
- **Ausências que não devem ser fabricadas:** números de economia de tempo, redução de custos, produtividade ou adoção; depoimentos de clientes; clientes nomeados em cases confidenciais; certificações de segurança ou conformidade.

## Product Principles

1. **Entender o processo antes do número.** Contexto, causas e limites precedem qualquer conclusão sobre um indicador.
2. **Tecnologia é meio; pessoas são o motivo.** Automação só vale quando devolve tempo e reduz esforço de quem executa a rotina.
3. **Não inventar métricas.** Resultados são descritos como objetivos ou mudanças observadas; números não auditados são identificados como conta pessoal.
4. **Separar o individual do coletivo.** A contribuição de Gustavo é declarada com precisão, sem absorver o trabalho de outras áreas.
5. **Confidencialidade primeiro.** Projetos corporativos só aparecem anonimizados, com dados fictícios ou sem detalhes internos.

## Accessibility & Inclusion

- WCAG 2.1 AA como piso: contraste de texto conferido, foco visível em todos os controles, alvos de toque de 44 px.
- `prefers-reduced-motion` respeitado: sem animação de entrada, inclinação do retrato, estrela cadente ou cintilação; constelação desenhada e parada.
- Menu mobile fecha com `Esc`, prende o foco no painel e devolve a rolagem exata no iOS.
- Conteúdo em português do Brasil; inglês intermediário e mandarim iniciante são informações de perfil, não requisitos de interface.
