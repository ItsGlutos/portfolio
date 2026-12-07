import { socials } from "@/content/profile";
import { InfoIcon } from "@/components/ui/icons";
import { ProjectsRail } from "@/components/projects/ProjectsRail";

export function Projects() {
  return (
    <ProjectsRail>
      <p className="projects__note">
        <InfoIcon />
        <span>
          Parte dos projetos é corporativa e permanece privada. Se quiser ver arquitetura,
          decisões ou uma demonstração com dados fictícios, me chame — apresento o que for
          possível.{" "}
          <a href={socials.linkedin.href} target="_blank" rel="noopener noreferrer">
            Perfil no LinkedIn
          </a>
          .
        </span>
      </p>
    </ProjectsRail>
  );
}
