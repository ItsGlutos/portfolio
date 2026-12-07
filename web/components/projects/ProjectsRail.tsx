"use client";

import {
  useEffect,
  useMemo,
  useRef,
  useState,
  type FocusEvent,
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
 * move o trilho no eixo X. Fora disso (toque, telas estreitas ou
 * `prefers-reduced-motion`), o mesmo trilho vira um carrossel nativo com snap.
 * A única barra de progresso é a global, no cabeçalho.
 */

type Mode = "pinned" | "native";
type ViewKey = "managerial" | "technical";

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

      <div className={styles.body}>
        <div className={styles.cardTop}>
          <p className={styles.kicker}>{card.kicker}</p>
          <span className={styles.year}>{card.year}</span>
        </div>

        <h3 className={styles.cardTitle} id={`project-${card.key}`}>
          {card.title}
        </h3>
        <p className={styles.desc}>{description}</p>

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
            {showcase?.video && (
              <span className={`${styles.tag} ${styles.videoTag}`}>
                <span className={styles.videoDot} aria-hidden="true" />
                Vídeo em breve
              </span>
            )}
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

  const sectionRef = useRef<HTMLElement>(null);
  const stickyRef = useRef<HTMLDivElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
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
    const wide = window.matchMedia("(min-width: 721px)");
    const coarse = window.matchMedia("(pointer: coarse)");

    const sync = () => {
      // Prender a seção só faz sentido com tela larga e sem toque como
      // ponteiro principal; em tablet deitado o carrossel nativo conduz melhor.
      setMode(
        !reduced.matches && wide.matches && !coarse.matches
          ? "pinned"
          : "native",
      );
    };

    sync();
    reduced.addEventListener("change", sync);
    wide.addEventListener("change", sync);
    coarse.addEventListener("change", sync);

    return () => {
      reduced.removeEventListener("change", sync);
      wide.removeEventListener("change", sync);
      coarse.removeEventListener("change", sync);
    };
  }, []);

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

      if (mode === "pinned") {
        track.style.transform = `translate3d(${-(progress * maxRef.current).toFixed(2)}px, 0, 0)`;
      }
    };

    const update = () => {
      frame = 0;

      if (mode === "pinned") {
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
      if (mode === "pinned") {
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
  }, [mode, filter]);

  /* No fallback (toque, tela estreita ou reduced motion) o trilho é um
     scroller nativo. A roda vertical continua valendo: converte deltaY em scrollLeft
     enquanto houver conteúdo para o lado; no começo/fim, deixa a página rolar. */
  useEffect(() => {
    if (mode !== "native") return;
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
  }, [mode]);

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
      if (mode === "pinned") {
        const start = section.getBoundingClientRect().top + window.scrollY;
        if (window.scrollY > start) {
          window.scrollTo({ top: start, behavior: scrollBehavior() });
        }
        return;
      }
      viewport.scrollTo({ left: 0, behavior: scrollBehavior() });
    });
  }, [filter, mode]);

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

    if (mode === "pinned") {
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

  return (
    <div className={styles.stage} data-mode={mode}>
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
                  {filters.map((item) => (
                    <button
                      key={item.key}
                      className="segmented__btn"
                      type="button"
                      aria-pressed={filter === item.key}
                      aria-controls="projects-track"
                      onClick={() => setFilter(item.key)}
                    >
                      {item.label}{" "}
                      <span className="segmented__count">
                        {formatCount(projectCount(item.key))}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className={styles.gallery}>
              <div
                className={styles.viewport}
                ref={viewportRef}
                data-lenis-prevent={mode === "native" ? "" : undefined}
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
