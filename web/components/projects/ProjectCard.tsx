import type { CSSProperties } from "react";
import type { Project } from "@/content/projects";
import { padIndex, pagflowNotice } from "@/content/projects";
import { asset } from "@/lib/asset";
import {
  ArrowRight,
  ClockIcon,
  LockIcon,
  MediumMark,
} from "@/components/ui/icons";
import { ReadingArt, StandardArt } from "./ProjectArt";
import { ProjectCta } from "./ProjectCta";
import { ProjectVideoSlot } from "./ProjectVideoSlot";
import { ProjectViews } from "./ProjectViews";

type ProjectCardProps = {
  project: Project;
  number: number;
  delay: number;
};

function cardStyle(number: number): CSSProperties {
  return {
    "--reveal-delay": number,
    viewTransitionName: `project-${number}`,
  } as CSSProperties;
}

function Tags({ tags }: { tags: readonly string[] }) {
  return (
    <div className="project__tags">
      {tags.map((tag) => (
        <span className="tag" key={tag}>
          {tag}
        </span>
      ))}
    </div>
  );
}

export function ProjectCard({ project, number, delay }: ProjectCardProps) {
  const style = cardStyle(delay);

  if (project.kind === "showcase") {
    return (
      <article
        className={`project project--wide project--showcase${project.video ? " project--has-video" : ""}`}
        data-category={project.categories.join(" ")}
        data-reveal=""
        style={style}
      >
        <div className="project__thumb project__thumb--icon">
          <span className="project__index">{padIndex(number)}</span>
          <span className="project__halo" aria-hidden="true" />
          <span className="project__live">
            <span className="project__live-dot" aria-hidden="true" />
            {project.badge}
          </span>
          <span className="project__icon-wrap">
            <img
              className="project__icon"
              src={asset(project.icon.src)}
              alt={project.icon.alt}
            />
          </span>
        </div>

        <div className="project__body">
          <h3>{project.title}</h3>
          <ProjectViews
            views={project.views}
            title={project.title}
            storageKey={`${project.slug}:view`}
          />
          <ProjectCta
            href={project.cta.href}
            label={project.cta.label}
            projectTitle={project.title}
            notice={project.cta.notice ? pagflowNotice : undefined}
          />
          <p className="project__meta">
            <span>{project.meta}</span>
            <span className="project__year">{project.year}</span>
          </p>
        </div>

        {project.video && (
          <ProjectVideoSlot video={project.video} title={project.title} />
        )}
      </article>
    );
  }

  if (project.kind === "reading") {
    return (
      <article
        className="project project--reading"
        data-category={project.categories.join(" ")}
        data-reveal=""
        style={style}
      >
        <div className="project__rail">
          <span className="project__index">{padIndex(number)}</span>
          <ReadingArt art={project.art} />
        </div>

        <div className="project__body">
          <h3>{project.title}</h3>
          <p className="project__desc">{project.description}</p>
          <Tags tags={project.tags} />
        </div>

        <div className="project__side">
          <p className="project__read-meta">
            <ClockIcon />
            {project.readMinutes} min de leitura
          </p>
          <a
            className="project__read"
            href={project.href}
            target="_blank"
            rel="noopener"
          >
            <MediumMark className="project__read-mark" />
            Ler no Medium
            <ArrowRight className="project__read-arrow" strokeWidth={2} />
            <span className="sr-only">(abre em uma nova aba)</span>
          </a>
          <p className="project__year">{project.year}</p>
        </div>
      </article>
    );
  }

  return (
    <article
      className="project"
      data-category={project.categories.join(" ")}
      data-reveal=""
      style={style}
    >
      <div className="project__thumb">
        <span className="project__index">{padIndex(number)}</span>
        <span className="project__status">
          <LockIcon />
          {project.status}
        </span>
        <StandardArt art={project.art} />
      </div>

      <div className="project__body">
        <h3>{project.title}</h3>
        <p className="project__desc">{project.description}</p>
        <Tags tags={project.tags} />
      </div>

      <div className="project__foot">
        <span>{project.foot}</span>
        <span className="project__year">{project.year}</span>
      </div>
    </article>
  );
}
