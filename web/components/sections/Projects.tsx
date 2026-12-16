import { socials } from "@/content/profile";
import { InfoIcon } from "@/components/ui/icons";
import { ProjectsCatalog } from "@/components/projects/ProjectsCatalog";

export function Projects() {
  return (
    <ProjectsCatalog>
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
    </ProjectsCatalog>
  );
}
