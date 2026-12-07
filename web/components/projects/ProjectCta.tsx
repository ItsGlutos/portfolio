import { ArrowRight } from "@/components/ui/icons";

/**
 * CTA de um case em destaque.
 *
 * O link leva ao site oficial do projeto e abre em nova aba. O case continua
 * na home com as duas leituras (gerencial e técnica); o produto em si vive
 * fora do portfólio.
 */

type ProjectCtaProps = {
  href: string;
  label: string;
  projectTitle: string;
};

export function ProjectCta({ href, label, projectTitle }: ProjectCtaProps) {
  return (
    <a
      className="project__cta"
      href={href}
      target="_blank"
      rel="noopener"
    >
      {label}
      <span className="sr-only">do {projectTitle}</span>
      <ArrowRight className="project__cta-arrow" strokeWidth={2} />
      <span className="sr-only">(abre em uma nova aba)</span>
    </a>
  );
}
