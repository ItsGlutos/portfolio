"use client";

import {
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  type FocusEvent,
  type KeyboardEvent,
  type ReactNode,
} from "react";
import {
  filters,
  matchesFilter,
  padIndex,
  projectCount,
  projects,
  type FilterKey,
  type Project,
} from "@/content/projects";
import { asset } from "@/lib/asset";
import { ArrowRight, LockIcon } from "@/components/ui/icons";
import { ReadingArt, StandardArt } from "@/components/projects/ProjectArt";
import styles from "./ProjectsRail.module.css";

/**
 * Projetos em trilho horizontal.
 *
 * Em telas largas a seção fica presa por uma altura extra e a rolagem vertical
 * move o trilho no eixo X. Fora disso (toque, telas estreitas, texto ampliado
 * ou `prefers-reduced-motion`), o mesmo trilho vira um carrossel nativo com
 * snap, e o cartão cresce com o próprio conteúdo.
 * A única barra de progresso é a global, no cabeçalho.
 */

type Mode = "pinned" | "native";
type ViewKey = "managerial" | "technical";

/* A medida do transbordo precisa acontecer antes da pintura: no servidor não
   há layout, então o efeito comum basta. */
const useClientLayoutEffect =
  typeof window === "undefined" ? useEffect : useLayoutEffect;

type CardModel = {
  key: string;
  number: number;
  kicker: string;
  title: string;
  description: string;
  tags: readonly string[];
  year: string;
  badge: string;
  media: Project;
  action?: { href: string; label: string };
  foot: string;
  private: boolean;
};

function toCard(project: Project, number: number): CardModel {
  if (project.kind === "showcase") {
    return {
      key: project.slug,
      number,
      kicker: project.kicker,
      title: project.title,
      description: project.views.managerial.description,
      tags: project.views.managerial.tags,
      year: project.year,
      badge: project.badge,
      media: project,
      action: { href: project.cta.href, label: project.cta.label },
      foot: project.meta,
      private: false,
    };
  }

  if (project.kind === "reading") {
    return {
      key: project.slug,
      number,
      kicker: project.kicker,
      title: project.title,
      description: project.description,
      tags: project.tags,
      year: project.year,
      badge: "Publicação",
      media: project,
      action: { href: project.href, label: "Ler no Medium" },
      foot: `${project.readMinutes} min de leitura`,
      private: false,
    };
  }

  return {
    key: project.slug,
    number,
    kicker: project.kicker,
    title: project.title,
    description: project.description,
    tags: project.tags,
    year: project.year,
    badge: project.status,
    media: project,
    foot: project.foot,
    private: true,
  };
}

function CardMedia({ project }: { project: Project }) {
  if (project.kind === "showcase") {
    return (
      <img
        className={styles.artIcon}
        src={asset(project.icon.src)}
        alt={project.icon.alt}
        width={512}
        height={512}
        loading="lazy"
        decoding="async"
        fetchPriority="low"
      />
    );
  }

  if (project.kind === "reading") {
    return (
      <div className={styles.art}>
        <ReadingArt art={project.art} />
      </div>
    );
  }

  return (
    <div className={styles.art}>
      <StandardArt art={project.art} />
    </div>
  );
}

function ProjectSlide({ card }: { card: CardModel }) {
  const showcase = card.media.kind === "showcase" ? card.media : null;
  const [view, setView] = useState<ViewKey>("managerial");

  useEffect(() => {
    if (!showcase) return;
    try {
      const saved = window.localStorage.getItem(`${showcase.slug}:view`);
      if (saved === "managerial" || saved === "technical") setView(saved);
    } catch {
      /* Armazenamento bloqueado: a visão gerencial segue como padrão. */
    }
  }, [showcase]);

  function choose(next: ViewKey) {
    setView(next);
    if (!showcase) return;
    try {
      window.localStorage.setItem(`${showcase.slug}:view`, next);
    } catch {
      /* A troca continua funcionando só nesta visita. */
    }
  }

  const description = showcase
    ? showcase.views[view].description
    : card.description;
  const tags = showcase ? showcase.views[view].tags : card.tags;

  return (
    <article className={styles.card} aria-labelledby={`project-${card.key}`}>
      <div className={styles.media}>
        <span className={styles.index}>{padIndex(card.number)}</span>
        {showcase && <span className={styles.halo} aria-hidden="true" />}
        <span className={styles.badge}>
          {card.private ? (
            <LockIcon />
          ) : (
            <span className={styles.badgeDot} aria-hidden="true" />
          )}
          {card.badge}
        </span>
        <span className={styles.watermark} aria-hidden="true">
          {padIndex(card.number)}
        </span>
        <CardMedia project={card.media} />
      </div>

      <div className={styles.body} data-project-body>
        <div className={styles.cardTop}>
          <p className={styles.kicker}>{card.kicker}</p>
          <span className={styles.year}>{card.year}</span>
        </div>

        <h3 className={styles.cardTitle} id={`project-${card.key}`}>
          {card.title}
        </h3>
        <p className={styles.desc} data-project-desc>
          {description}
        </p>

        <div className={styles.bottom}>
          {showcase && (
            <div
              className={styles.viewToggle}
              role="group"
              aria-label={`Tipo de leitura do ${showcase.title}`}
            >
              <button
                type="button"
                aria-pressed={view === "managerial"}
                onClick={() => choose("managerial")}
              >
                Gerencial
              </button>
              <button
                type="button"
                aria-pressed={view === "technical"}
                onClick={() => choose("technical")}
              >
                Técnica
              </button>
            </div>
          )}

          <div className={styles.tags}>
            {tags.map((tag) => (
              <span className={styles.tag} key={tag}>
                {tag}
              </span>
            ))}
          </div>
        </div>

        <div className={styles.foot}>
          <span className={styles.footLabel}>{card.foot}</span>
          {card.action ? (
            <a
              className={styles.action}
              href={card.action.href}
              target="_blank"
              rel="noopener"
            >
              {card.action.label}
              <ArrowRight strokeWidth={2} />
              <span className="sr-only">
                do {card.title} (abre em uma nova aba)
              </span>
            </a>
          ) : null}
        </div>
      </div>
    </article>
  );
}

function formatCount(value: number): string {
  return String(value).padStart(2, "0");
}

/* O gesto de navegação respeita `prefers-reduced-motion`: o trilho salta,
   em vez de deslizar, quando o sistema pede menos movimento. */
function scrollBehavior(): ScrollBehavior {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ? "auto"
    : "smooth";
}

export function ProjectsRail({ children }: { children?: ReactNode }) {
  const [filter, setFilter] = useState<FilterKey>("todos");
  const [mode, setMode] = useState<Mode>("native");
  const [cramped, setCramped] = useState(false);

  /* Preso só vale se a altura da janela comporta o cartão de duas colunas.
     Com texto ampliado (preferência de fonte do navegador) o conteúdo deixa
     de caber e o cartão preso fatiaria título e descrição; nesse caso o
     carrossel nativo assume, onde o cartão cresce com o texto. */
  const activeMode: Mode = mode === "pinned" && !cramped ? "pinned" : "native";

  const sectionRef = useRef<HTMLElement>(null);
  const stickyRef = useRef<HTMLDivElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const probeRef = useRef<HTMLSpanElement>(null);
  const maxRef = useRef(0);
  const progressRef = useRef(0);

  const visible = useMemo(
    () => projects.filter((project) => matchesFilter(project, filter)),
    [filter],
  );

  const cards = useMemo(
    () => visible.map((project) => toCard(project, projects.indexOf(project))),
    [visible],
  );

  /* O modo é decidido no cliente: SSR e primeiro paint usam o carrossel
     nativo, que funciona sem medida nenhuma. */
  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const wide = window.matchMedia("(min-width: 1280px)");
    const coarse = window.matchMedia("(pointer: coarse)");

    const sync = () => {
      // Prender a seção só faz sentido com tela larga e sem toque como
      // ponteiro principal; em tablet deitado o carrossel nativo conduz melhor.
      // Cada mudança de contexto reabre a medição de espaço.
      setCramped(false);
      setMode(
        !reduced.matches && wide.matches && !coarse.matches
          ? "pinned"
          : "native",
      );
    };

    /* Redimensionar a janela pode devolver espaço ao cartão preso; a nova
       medida decide de novo se ele cabe. */
    let resizeTimer = 0;
    const onResize = () => {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(() => setCramped(false), 150);
    };

    sync();
    reduced.addEventListener("change", sync);
    wide.addEventListener("change", sync);
    coarse.addEventListener("change", sync);
    window.addEventListener("resize", onResize);

    return () => {
      window.clearTimeout(resizeTimer);
      reduced.removeEventListener("change", sync);
      wide.removeEventListener("change", sync);
      coarse.removeEventListener("change", sync);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  /* A sonda mede `1rem`: quando o tamanho-base de fonte muda, o cartão preso
     pode voltar a caber. A medida é refeita nesse instante. */
  useEffect(() => {
    const probe = probeRef.current;
    if (!probe) return;
    const observer = new ResizeObserver(() => setCramped(false));
    observer.observe(probe);
    return () => observer.disconnect();
  }, []);

  /* O cartão preso tem altura fixa: se o conteúdo não cabe, as tags e o CTA
     somem e o título é espremido. Medir o transbordo evita esse corte. */
  useClientLayoutEffect(() => {
    if (activeMode !== "pinned") return;
    const track = trackRef.current;
    if (!track) return;

    let cancelled = false;
    let frame = 0;

    const check = () => {
      frame = 0;
      if (cancelled) return;
      for (const body of track.querySelectorAll<HTMLElement>(
        "[data-project-body]",
      )) {
        if (body.scrollHeight > body.clientHeight + 1) {
          setCramped(true);
          return;
        }
      }
    };

    const request = () => {
      if (frame || cancelled) return;
      frame = window.requestAnimationFrame(check);
    };

    /* A ampliação de texto do navegador troca a métrica sem redimensionar a
       janela: o observador de cada descrição reabre a medida nesse caso.
       Observar todas importa porque a leitura técnica de um case pode ser
       mais alta que a gerencial. */
    const copyObserver = new ResizeObserver(request);
    track
      .querySelectorAll<HTMLElement>("[data-project-desc]")
      .forEach((sample) => copyObserver.observe(sample));

    check();
    window.addEventListener("resize", request);
    document.fonts?.ready.then(request).catch(() => {});

    return () => {
      cancelled = true;
      copyObserver.disconnect();
      window.removeEventListener("resize", request);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, [activeMode, filter]);

  /* Medida + leitura da rolagem. O React não re-renderiza a cada frame:
     transform da barra e do trilho são escritos direto no DOM. */
  useEffect(() => {
    const section = sectionRef.current;
    const sticky = stickyRef.current;
    const viewport = viewportRef.current;
    const track = trackRef.current;
    if (!section || !sticky || !viewport || !track) return;

    let frame = 0;

    const applyProgress = (value: number) => {
      const progress = Math.max(0, Math.min(1, value));
      progressRef.current = progress;

      if (activeMode === "pinned") {
        track.style.transform = `translate3d(${-(progress * maxRef.current).toFixed(2)}px, 0, 0)`;
      }
    };

    const update = () => {
      frame = 0;

      if (activeMode === "pinned") {
        const start = section.getBoundingClientRect().top + window.scrollY;
        const raw = maxRef.current > 0 ? (window.scrollY - start) / maxRef.current : 1;
        applyProgress(raw);
        return;
      }

      const raw =
        maxRef.current > 0 ? viewport.scrollLeft / maxRef.current : 1;
      applyProgress(raw);
    };

    const requestUpdate = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(update);
    };

    const measure = () => {
      if (activeMode === "pinned") {
        maxRef.current = Math.max(0, track.scrollWidth - viewport.clientWidth);
        section.style.height = `${sticky.clientHeight + maxRef.current}px`;
      } else {
        section.style.height = "";
        track.style.transform = "";
        maxRef.current = Math.max(0, viewport.scrollWidth - viewport.clientWidth);
      }

      update();
    };

    measure();

    window.addEventListener("scroll", requestUpdate, { passive: true });
    window.addEventListener("resize", measure);
    viewport.addEventListener("scroll", requestUpdate, { passive: true });

    const observer = new ResizeObserver(measure);
    observer.observe(track);
    observer.observe(viewport);
    observer.observe(sticky);

    return () => {
      window.removeEventListener("scroll", requestUpdate);
      window.removeEventListener("resize", measure);
      viewport.removeEventListener("scroll", requestUpdate);
      observer.disconnect();
      if (frame) window.cancelAnimationFrame(frame);
      section.style.height = "";
      track.style.transform = "";
    };
  }, [activeMode, filter]);

  /* No fallback (toque, tela estreita, texto ampliado ou reduced motion) o
     trilho é um scroller nativo. A roda vertical continua valendo: converte
     deltaY em scrollLeft enquanto houver conteúdo para o lado; no começo/fim,
     deixa a página rolar. */
  useEffect(() => {
    if (activeMode !== "native") return;
    const viewport = viewportRef.current;
    if (!viewport) return;

    const onWheel = (event: WheelEvent) => {
      if (Math.abs(event.deltaY) <= Math.abs(event.deltaX)) return;

      const max = viewport.scrollWidth - viewport.clientWidth;
      if (max <= 0) return;

      const next = viewport.scrollLeft + event.deltaY;
      if ((next <= 0 && event.deltaY < 0) || (next >= max && event.deltaY > 0)) {
        return;
      }

      event.preventDefault();
      viewport.scrollLeft = Math.max(0, Math.min(max, next));
    };

    viewport.addEventListener("wheel", onWheel, { passive: false });
    return () => viewport.removeEventListener("wheel", onWheel);
  }, [activeMode]);

  /* Trocar o filtro reordena o trilho: volta ao começo para a leitura não
     começar no meio de uma lista nova. */
  const previousFilter = useRef(filter);
  useEffect(() => {
    if (previousFilter.current === filter) return;
    previousFilter.current = filter;

    const section = sectionRef.current;
    const viewport = viewportRef.current;
    if (!section || !viewport) return;

    window.requestAnimationFrame(() => {
      if (activeMode === "pinned") {
        const start = section.getBoundingClientRect().top + window.scrollY;
        if (window.scrollY > start) {
          window.scrollTo({ top: start, behavior: scrollBehavior() });
        }
        return;
      }
      viewport.scrollTo({ left: 0, behavior: scrollBehavior() });
    });
  }, [filter, activeMode]);

  /* Ao focar um link de um cartão que está fora da área visível, o trilho
     se move até ele. Sem isso, o Tab alcança um foco que ninguém vê. */
  function revealFocused(event: FocusEvent<HTMLDivElement>) {
    const card = (event.target as HTMLElement).closest("article");
    const viewport = viewportRef.current;
    const section = sectionRef.current;
    if (!card || !viewport || !section || maxRef.current <= 0) return;

    const cardRect = card.getBoundingClientRect();
    const viewportRect = viewport.getBoundingClientRect();
    if (
      cardRect.left >= viewportRect.left - 1 &&
      cardRect.right <= viewportRect.right + 1
    ) {
      return;
    }

    const delta =
      cardRect.left < viewportRect.left
        ? cardRect.left - viewportRect.left
        : cardRect.right - viewportRect.right;

    if (activeMode === "pinned") {
      const start = section.getBoundingClientRect().top + window.scrollY;
      const target = Math.max(
        0,
        Math.min(1, progressRef.current + delta / maxRef.current),
      );
      window.scrollTo({
        top: start + target * maxRef.current,
        behavior: scrollBehavior(),
      });
      return;
    }

    viewport.scrollTo({
      left: viewport.scrollLeft + delta,
      behavior: scrollBehavior(),
    });
  }

  /* No modo nativo o próprio trilho recebe foco: sem isso, quem usa teclado
     não alcança os cartões que não têm link. Setas percorrem um cartão por
     vez; Home e End vão às pontas. */
  function handleRailKeys(event: KeyboardEvent<HTMLDivElement>) {
    if (activeMode !== "native") return;

    const viewport = event.currentTarget;
    if (event.target !== viewport) return;

    const max = viewport.scrollWidth - viewport.clientWidth;
    if (max <= 0) return;

    if (event.key === "Home" || event.key === "End") {
      event.preventDefault();
      viewport.scrollTo({
        left: event.key === "Home" ? 0 : max,
        behavior: scrollBehavior(),
      });
      return;
    }

    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;

    const items = viewport.querySelectorAll("article");
    const first = items[0];
    const second = items[1];
    const step =
      first && second
        ? second.getBoundingClientRect().left - first.getBoundingClientRect().left
        : viewport.clientWidth * 0.8;

    event.preventDefault();
    viewport.scrollBy({
      left: event.key === "ArrowRight" ? step : -step,
      behavior: scrollBehavior(),
    });
  }

  return (
    <div className={styles.stage} data-mode={activeMode}>
      <span className={styles.probe} ref={probeRef} aria-hidden="true" />
      <section
        className={styles.section}
        id="projetos"
        aria-labelledby="projetos-title"
        ref={sectionRef}
      >
        <div className={styles.sticky} ref={stickyRef}>
          <div className={styles.shell}>
            <div className={styles.top}>
              <div className={styles.intro}>
                <h2 className={styles.title} id="projetos-title">
                  Casos selecionados.
                </h2>
                <p className={styles.lead}>
                  Seis trabalhos entre automação, produto, dados e ética em IA. Role
                  para baixo para percorrer na horizontal; no toque, arraste para o lado.
                </p>
              </div>

              <div className={styles.filters}>
                <div
                  className="segmented"
                  role="group"
                  aria-label="Filtrar projetos por categoria"
                >
                  {filters.map((item) => {
                    const count = projectCount(item.key);
                    return (
                      <button
                        key={item.key}
                        className="segmented__btn"
                        type="button"
                        aria-label={`${item.label}, ${count} ${
                          count === 1 ? "projeto" : "projetos"
                        }`}
                        aria-pressed={filter === item.key}
                        aria-controls="projects-track"
                        onClick={() => setFilter(item.key)}
                      >
                        {item.label}{" "}
                        <span className="segmented__count">
                          {formatCount(count)}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className={styles.gallery}>
              <p className="sr-only" id="projects-rail-hint">
                Use as setas esquerda e direita, Home e End para percorrer os
                projetos.
              </p>
              <div
                className={styles.viewport}
                ref={viewportRef}
                role={activeMode === "native" ? "region" : undefined}
                aria-label={
                  activeMode === "native" ? "Carrossel de projetos" : undefined
                }
                aria-describedby={
                  activeMode === "native" ? "projects-rail-hint" : undefined
                }
                tabIndex={activeMode === "native" ? 0 : undefined}
                onKeyDown={handleRailKeys}
              >
                <div
                  className={styles.track}
                  id="projects-track"
                  ref={trackRef}
                  role="group"
                  aria-label="Projetos"
                  onFocus={revealFocused}
                >
                  {cards.map((card) => (
                    <ProjectSlide key={card.key} card={card} />
                  ))}
                </div>
              </div>
            </div>

            <p className="sr-only" aria-live="polite">
              {cards.length}{" "}
              {cards.length === 1 ? "projeto exibido" : "projetos exibidos"}
            </p>
          </div>
        </div>
      </section>

      {children ? (
        <div className={styles.noteWrap}>
          <div className={styles.noteInner}>{children}</div>
        </div>
      ) : null}
    </div>
  );
}
