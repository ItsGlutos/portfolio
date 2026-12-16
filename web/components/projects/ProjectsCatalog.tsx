"use client";

import { useEffect, useMemo, useState, type ReactNode } from "react";
import {
  filters,
  matchesFilter,
  padIndex,
  projectCount,
  projects,
  type FilterKey,
  type Project,
  type ReadingProject,
  type ShowcaseProject,
  type StandardProject,
} from "@/content/projects";
import { asset } from "@/lib/asset";
import { ArrowRight, LockIcon } from "@/components/ui/icons";
import { ReadingArt, StandardArt } from "@/components/projects/ProjectArt";
import styles from "./ProjectsCatalog.module.css";

/**
 * Catálogo de projetos em pranchas.
 *
 * Os seis trabalhos ficam visíveis em rolagem vertical comum, agrupados por
 * peso: produtos publicados em pranchas largas, publicações em faixas de
 * leitura e cases privados em cartões compactos. Os filtros recortam o
 * catálogo e escondem os grupos vazios; a numeração 01–06 é estável porque vem
 * da ordem original em `content/projects.ts`.
 */

type ViewKey = "managerial" | "technical";

type IndexedProject = { project: Project; index: number };

const groupOrder: readonly { kind: Project["kind"]; label: string }[] = [
  { kind: "showcase", label: "Produtos publicados" },
  { kind: "reading", label: "Publicações" },
  { kind: "standard", label: "Cases privados" },
];

function formatCount(value: number): string {
  return String(value).padStart(2, "0");
}

function ProjectAction({
  href,
  label,
  title,
}: {
  href: string;
  label: string;
  title: string;
}) {
  return (
    <a className={styles.action} href={href} target="_blank" rel="noopener">
      {label}
      <ArrowRight strokeWidth={2} />
      <span className="sr-only"> do {title} (abre em uma nova aba)</span>
    </a>
  );
}

function ShowcasePlate({
  project,
  index,
}: {
  project: ShowcaseProject;
  index: number;
}) {
  const [view, setView] = useState<ViewKey>("managerial");

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(`${project.slug}:view`);
      if (saved === "managerial" || saved === "technical") setView(saved);
    } catch {
      /* Armazenamento bloqueado: a visão gerencial segue como padrão. */
    }
  }, [project.slug]);

  function choose(next: ViewKey) {
    setView(next);
    try {
      window.localStorage.setItem(`${project.slug}:view`, next);
    } catch {
      /* A troca continua funcionando só nesta visita. */
    }
  }

  const copy = project.views[view];

  return (
    <article className={styles.plate} aria-labelledby={`project-${project.slug}`}>
      <div className={styles.plateMedia}>
        <span className={styles.index}>{padIndex(index)}</span>
        <span className={styles.badge}>
          <span className={styles.badgeDot} aria-hidden="true" />
          {project.badge}
        </span>
        <span className={styles.watermark} aria-hidden="true">
          {padIndex(index)}
        </span>
        <span className={styles.halo} aria-hidden="true" />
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
      </div>

      <div className={styles.plateBody}>
        <div className={styles.cardTop}>
          <p className={styles.kicker}>{project.kicker}</p>
          <span className={styles.year}>{project.year}</span>
        </div>

        <h4 className={styles.plateTitle} id={`project-${project.slug}`}>
          {project.title}
        </h4>
        <p className={styles.plateDesc}>{copy.description}</p>

        <div className={styles.bottom}>
          <div
            className={styles.viewToggle}
            role="group"
            aria-label={`Tipo de leitura do ${project.title}`}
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

          <div className={styles.tags}>
            {copy.tags.map((tag) => (
              <span className={styles.tag} key={tag}>
                {tag}
              </span>
            ))}
          </div>
        </div>

        <div className={styles.foot}>
          <span className={styles.footLabel}>{project.meta}</span>
          <ProjectAction
            href={project.cta.href}
            label={project.cta.label}
            title={project.title}
          />
        </div>
      </div>
    </article>
  );
}

function ReadingStrip({
  project,
  index,
}: {
  project: ReadingProject;
  index: number;
}) {
  return (
    <article className={styles.strip} aria-labelledby={`project-${project.slug}`}>
      <div className={styles.stripMedia}>
        <span className={styles.index}>{padIndex(index)}</span>
        <span className={styles.watermark} aria-hidden="true">
          {padIndex(index)}
        </span>
        <ReadingArt art={project.art} />
      </div>

      <div className={styles.stripBody}>
        <div className={styles.cardTop}>
          <p className={styles.kicker}>{project.kicker}</p>
          <span className={styles.year}>{project.year}</span>
        </div>

        <h4 className={styles.stripTitle} id={`project-${project.slug}`}>
          {project.title}
        </h4>
        <p className={styles.stripDesc}>{project.description}</p>

        <div className={styles.tags}>
          {project.tags.map((tag) => (
            <span className={styles.tag} key={tag}>
              {tag}
            </span>
          ))}
        </div>
      </div>

      <div className={styles.stripSide}>
        <span className={styles.badge}>
          <span className={styles.badgeDot} aria-hidden="true" />
          Publicação
        </span>

        <div className={styles.sideFoot}>
          <span className={styles.footLabel}>{project.readMinutes} min de leitura</span>
          <ProjectAction href={project.href} label="Ler no Medium" title={project.title} />
        </div>
      </div>
    </article>
  );
}

function PrivateCard({
  project,
  index,
}: {
  project: StandardProject;
  index: number;
}) {
  return (
    <article className={styles.compact} aria-labelledby={`project-${project.slug}`}>
      <div className={styles.compactMedia}>
        <span className={styles.index}>{padIndex(index)}</span>
        <span className={styles.badge}>
          <LockIcon />
          {project.status}
        </span>
        <span className={styles.watermark} aria-hidden="true">
          {padIndex(index)}
        </span>
        <StandardArt art={project.art} />
      </div>

      <div className={styles.compactBody}>
        <div className={styles.cardTop}>
          <p className={styles.kicker}>{project.kicker}</p>
          <span className={styles.year}>{project.year}</span>
        </div>

        <h4 className={styles.compactTitle} id={`project-${project.slug}`}>
          {project.title}
        </h4>
        <p className={styles.compactDesc}>{project.description}</p>

        <div className={styles.bottom}>
          <div className={styles.tags}>
            {project.tags.map((tag) => (
              <span className={styles.tag} key={tag}>
                {tag}
              </span>
            ))}
          </div>
        </div>

        <div className={styles.foot}>
          <span className={styles.footLabel}>{project.foot}</span>
        </div>
      </div>
    </article>
  );
}

export function ProjectsCatalog({ children }: { children?: ReactNode }) {
  const [filter, setFilter] = useState<FilterKey>("todos");

  const indexed = useMemo<IndexedProject[]>(
    () => projects.map((project, index) => ({ project, index })),
    [],
  );

  const visible = useMemo(
    () => indexed.filter(({ project }) => matchesFilter(project, filter)),
    [indexed, filter],
  );

  const groups = useMemo(
    () =>
      groupOrder
        .map((group) => ({
          ...group,
          items: visible.filter(({ project }) => project.kind === group.kind),
        }))
        .filter((group) => group.items.length > 0),
    [visible],
  );

  return (
    <section className="section" id="projetos" aria-labelledby="projetos-title">
      <div className="container">
        <header className={styles.head} data-reveal>
          <div className={styles.intro}>
            <h2 className={styles.title} id="projetos-title">
              Casos selecionados.
            </h2>
            <p className={styles.lead}>
              Seis trabalhos entre automação, produto, dados e ética em IA: dois produtos
              publicados, duas publicações e dois cases privados. Filtre por categoria para
              recortar o catálogo.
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
                    aria-controls="projects-catalog"
                    onClick={() => setFilter(item.key)}
                  >
                    {item.label}{" "}
                    <span className="segmented__count">{formatCount(count)}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </header>

        <div className={styles.catalog} id="projects-catalog">
          {groups.map((group) => {
            const listClass =
              group.kind === "showcase"
                ? styles.plates
                : group.kind === "reading"
                  ? styles.strips
                  : styles.privates;

            return (
              <section
                key={group.kind}
                className={styles.group}
                aria-labelledby={`projects-group-${group.kind}`}
              >
                <div className={styles.groupHead}>
                  <h3
                    className={styles.groupTitle}
                    id={`projects-group-${group.kind}`}
                  >
                    {group.label}
                  </h3>
                  <span className={styles.groupRule} aria-hidden="true" />
                  <span className={styles.groupCount} aria-hidden="true">
                    {formatCount(group.items.length)}
                  </span>
                </div>

                <div className={listClass}>
                  {group.items.map(({ project, index }) => {
                    if (project.kind === "showcase") {
                      return (
                        <ShowcasePlate key={project.slug} project={project} index={index} />
                      );
                    }
                    if (project.kind === "reading") {
                      return (
                        <ReadingStrip key={project.slug} project={project} index={index} />
                      );
                    }
                    return (
                      <PrivateCard key={project.slug} project={project} index={index} />
                    );
                  })}
                </div>
              </section>
            );
          })}

          {visible.length === 0 ? (
            <p className={styles.empty}>Nenhum projeto encontrado nesta categoria.</p>
          ) : null}
        </div>

        <p className="sr-only" aria-live="polite">
          {visible.length}{" "}
          {visible.length === 1 ? "projeto exibido" : "projetos exibidos"}
        </p>

        {children}
      </div>
    </section>
  );
}
