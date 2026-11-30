import { contactCta } from "@/content/profile";
import { ArrowUpRight, GitHubMark, MailIcon } from "@/components/ui/icons";

const icons = {
  mail: MailIcon,
  github: GitHubMark,
  "arrow-up-right": ArrowUpRight,
} as const;

export function Contact() {
  const [primary, ...links] = contactCta;
  const PrimaryIcon = icons[primary.icon];

  return (
    <section className="section" id="contato" aria-labelledby="contato-title">
      <div className="container">
        <div className="contact__panel" data-reveal>
          <h2 id="contato-title">
            Tem um desafio?
            <br />
            <em>Eu aceito</em>
          </h2>
          <p className="contact__lead">
            Estou aberto a conversas sobre análise de dados, melhoria de processos,
            automação e projetos em que tecnologia e pessoas precisem caminhar juntas. Se
            você chegou até aqui, me conte o problema — o resto a gente organiza.
          </p>

          <div className="contact__actions">
            <a className="btn btn--primary btn--lg" href={primary.href}>
              {primary.label}
              <PrimaryIcon />
            </a>

            <div className="contact__links">
              {links.map((action) => {
                const Icon = icons[action.icon];
                return (
                  <a
                    key={action.label}
                    className="contact__link"
                    href={action.href}
                    target={action.external ? "_blank" : undefined}
                    rel={action.external ? "noopener noreferrer" : undefined}
                  >
                    {action.label}
                    <Icon />
                  </a>
                );
              })}
            </div>
          </div>

          <p className="contact__hint">Cajamar, São Paulo · Brasil</p>
        </div>
      </div>
    </section>
  );
}
