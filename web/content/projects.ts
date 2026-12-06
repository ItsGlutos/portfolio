/**
 * Projetos como dados tipados. Os cartões, o filtro e os contadores saem
 * todos daqui — número digitado à mão não existe mais.
 */

export type Category = "dados" | "automacao";

type BaseProject = {
  slug: string;
  kicker: string;
  title: string;
  description: string;
  tags: readonly string[];
  year: string;
  categories: readonly Category[];
};

/** Leitura do PagFlow: o mesmo case em duas profundidades. */
export type ProjectView = {
  label: string;
  description: string;
  tags: readonly string[];
};

/** Slot de vídeo do case. Sem `src`, o cartão reserva o espaço e avisa "em breve". */
export type ProjectVideo = {
  label: string;
  note: string;
  /** Caminho público do arquivo (ex.: "/assets/projects/frete-liquido-demo.mp4"). */
  src?: string;
  /** Imagem de capa exibida antes do play. */
  poster?: string;
};

export type ShowcaseProject = Omit<BaseProject, "description" | "tags"> & {
  kind: "showcase";
  cta: {
    label: string;
    href: string;
    external: boolean;
    /** Aviso de prévia desktop (só o PagFlow precisa). */
    notice?: boolean;
  };
  meta: string;
  badge: string;
  icon: { src: string; alt: string };
  video?: ProjectVideo;
  /** Gerencial vem primeiro: é a porta de entrada de quem não é técnico. */
  views: { managerial: ProjectView; technical: ProjectView };
};

export type ReadingProject = BaseProject & {
  kind: "reading";
  readMinutes: number;
  href: string;
  art: "merge" | "graph";
};

export type StandardProject = BaseProject & {
  kind: "standard";
  art: "kpi" | "automation";
  status: "Privado";
  foot: string;
};

export type Project = ShowcaseProject | ReadingProject | StandardProject;

export const projects: readonly Project[] = [
  {
    kind: "showcase",
    slug: "pagflow",
    kicker: "Automação · Case em destaque",
    title: "PagFlow",
    views: {
      managerial: {
        label: "Gerencial",
        description:
          "Uma ferramenta de desktop que elimina a montagem manual de relatórios: lê os extratos de pagamento do SAP, consolida tudo em uma planilha única e deixa o envio por e-mail pronto em um clique. Foi desenhada para quem não programa e ajustada com o feedback de quem usa a rotina. Todo o processamento acontece na máquina — nenhum arquivo sai para servidores externos.",
        tags: ["Automação", "Produto", "Adoção", "Privacidade"],
      },
      technical: {
        label: "Técnica",
        description:
          "App desktop em Python/PyQt6. Lê os extratos FBL1N e REL_LOG do SAP, cruza com a planilha de contatos das transportadoras, consolida e formata o .xlsx; o envio usa o Outlook Desktop local, com anexos e blocos condicionais por tipo de documento. Arquitetura local, sem backend, telemetria ou persistência de dados do usuário. A demo no navegador é uma réplica visual em HTML/CSS/JS: simula a interface, não processa arquivos.",
        tags: ["Python", "PyQt6", "SAP", "Outlook"],
      },
    },
    year: "2026",
    categories: ["automacao"],
    cta: {
      label: "Abrir o app interativo",
      href: "pagflow/",
      external: true,
      notice: true,
    },
    badge: "Demo ao vivo",
    icon: {
      src: "/assets/projects/pagflow-icon.svg",
      alt: "Ícone oficial do PagFlow: cifrão escuro sobre uma seta circular azul, em um quadrado arredondado azul-marinho.",
    },
    meta: "12 temas · sem instalação",
  },
  {
    kind: "showcase",
    slug: "frete-liquido",
    kicker: "Reforma tributária · Produto publicado",
    title: "Frete Líquido",
    views: {
      managerial: {
        label: "Gerencial",
        description:
          "Um simulador para quem paga o frete descobrir quanto realmente recupera de CBS/IBS e comparar transportadoras pelo custo líquido, não pelo preço nominal. Mostra o delta contra o cenário atual, o efeito no caixa ano a ano, uma recomendação com prazo e o preço-teto de cada contrato — sempre com a memória do cálculo e o selo de certeza (Lei, Referência ou Premissa).",
        tags: ["Reforma tributária", "Logística", "Custo líquido", "Decisão"],
      },
      technical: {
        label: "Técnica",
        description:
          "Aplicação Node sem dependências orquestra dois motores Spring Boot oficiais da Receita: regime regular (8080) e Simples Nacional (8082), ambos Java 25 sobre um SQLite compartilhado versionado com Flyway. O app monta o item de CT-e (NBS 105011220, cClassTrib 000001), escolhe o motor pelo regime do transportador e trata o destaque como teto do crédito; nenhuma alíquota é reimplementada. A vitrine é React 19 + Vite no GitHub Pages; o app desktop é .NET 8 + Avalonia.",
        tags: ["Node.js", "Spring Boot", "Java 25", "React", "Avalonia"],
      },
    },
    year: "2026",
    categories: ["dados", "automacao"],
    cta: {
      label: "Abrir o site do projeto",
      href: "https://itsglutos.github.io/frete-liquido/",
      external: true,
    },
    badge: "Site publicado",
    icon: {
      src: "/assets/projects/frete-liquido-icon.svg",
      alt: "Ícone do Frete Líquido: um caminhão prata sob uma gota azul, sobre fundo azul-marinho.",
    },
    video: {
      label: "Vídeo de demonstração",
      note: "Em breve: o fluxo do Norte ao comparador, com a memória de cálculo aberta.",
      // Quando a gravação estiver pronta, informe o caminho público:
      // src: "/assets/projects/frete-liquido-demo.mp4",
      // poster: "/assets/projects/frete-liquido-demo-poster.jpg",
    },
    meta: "GitHub Pages · app desktop",
  },
  {
    kind: "reading",
    slug: "power-query-empatia",
    kicker: "Publicação · Medium",
    title:
      "Como a empatia guiou a transformação da minha equipe com o Power Query",
    description:
      "Três horas por dia iam embora em extrair, tratar e carregar dados. A automação em Power Query encurtou o trabalho repetitivo — mas o que destravou a adoção foi ensinar em conjunto, começando por quem mais travava com tecnologia.",
    tags: ["Power Query", "UX", "ETL", "Times"],
    year: "2026",
    categories: ["dados"],
    readMinutes: 5,
    href: "https://medium.com/@glutox/como-a-empatia-guiou-a-transforma%C3%A7%C3%A3o-da-minha-equipe-com-o-power-query-0b5a5a5043d4",
    art: "merge",
  },
  {
    kind: "reading",
    slug: "ia-generativa-nao-e-neutra",
    kicker: "Publicação · Medium",
    title:
      "IA generativa não é neutra. E você, como desenvolvedor, tem responsabilidade nisso",
    description:
      "Modelos não nascem neutros: aprendem com dados que carregam o viés humano. Do COMPAS ao redlining do Meta, o artigo percorre casos reais e defende a ética como requisito técnico — documentação, rastreabilidade e métricas separadas por grupo social.",
    tags: ["IA generativa", "Ética", "LGPD", "Análise de dados"],
    year: "2026",
    categories: ["dados"],
    readMinutes: 5,
    href: "https://medium.com/@glutox/ia-generativa-n%C3%A3o-%C3%A9-neutra-e-voc%C3%AA-como-desenvolvedor-tem-responsabilidade-nisso-9f51881732b6",
    art: "graph",
  },
  {
    kind: "standard",
    slug: "gestao-de-kpi",
    kicker: "Qualidade · Indicadores logísticos",
    title: "Gestão de KPI",
    description:
      "Tratamento e controle de indicadores de medição de qualidade operacional entre transportadores, cálculos automatizados com Python e visualização completa em Dashboards PBI.",
    tags: ["Análise de indicadores", "Logística", "Colaboração"],
    year: "2026",
    categories: ["dados"],
    art: "kpi",
    status: "Privado",
    foot: "Case sob demanda",
  },
  {
    kind: "standard",
    slug: "rotina-financeira",
    kicker: "Pagamentos",
    title: "Rotina Financeira",
    description:
      "Otimização de fluxos financeiros com automações de apoio à equipe. O trabalho envolveu entender a rotina, simplificar etapas e reduzir o esforço manual para que o time tivesse mais tempo de acompanhar e analisar o que importava.",
    tags: ["Automação", "Processos", "Suporte à equipe", "Pagamentos"],
    year: "2025–2026",
    categories: ["automacao"],
    art: "automation",
    status: "Privado",
    foot: "Experiência profissional",
  },
];

/**
 * Aviso de mobile da prévia do PagFlow.
 *
 * O app real é uma janela PyQt6 de 1280 × 960. A réplica escala para caber em
 * qualquer tela, mas a 390 px de largura fica em ~27%: o texto deixa de ser
 * legível e os controles ficam fora de alcance. O aviso aparece no cartão e,
 * no celular, num diálogo antes de abrir — sem esconder a demo de ninguém.
 */
export const pagflowNotice = {
  hint: "Feito para desktop — no celular pode falhar.",
  label: "Aviso · prévia desktop",
  title: "O PagFlow é um app de desktop",
  body: "A prévia reproduz uma janela de 1280 × 960. No celular ela fica reduzida e pode apresentar erros: textos ilegíveis, controles fora de alcance e rolagem lateral. Para avaliar a experiência completa, abra em um computador.",
  confirm: "Abrir no celular",
  cancel: "Agora não",
} as const;

export type FilterKey = "todos" | Category;

export const filters: readonly { key: FilterKey; label: string }[] = [
  { key: "todos", label: "Todos" },
  { key: "dados", label: "Dados" },
  { key: "automacao", label: "Automação" },
];

/** Contagem derivada: impossível divergir dos cartões. */
export function projectCount(filter: FilterKey): number {
  return filter === "todos"
    ? projects.length
    : projects.filter((project) => project.categories.includes(filter)).length;
}

export function matchesFilter(project: Project, filter: FilterKey): boolean {
  return filter === "todos" || project.categories.includes(filter);
}

export function padIndex(position: number): string {
  return String(position + 1).padStart(2, "0");
}
