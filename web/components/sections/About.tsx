import type { CSSProperties } from "react";
import { facts, pillars, toolbox } from "@/content/profile";

export function About() {
  return (
    <section className="section" id="sobre" aria-labelledby="sobre-title">
      <div className="container">
        <div className="section-head" data-reveal>
          <h2 id="sobre-title">
            Dados com contexto.
            <br />
            Decisões com critério.
          </h2>
          <p>
            Não separo o número do processo que o produziu. Meu trabalho é entender o
            que o indicador representa, ouvir quem executa a operação e usar tecnologia
            para reduzir esforço — não para esconder complexidade.
          </p>
        </div>

        <div className="about__layout">
          <div className="about__grid">
            <div className="about__aside" data-reveal>
              <blockquote className="pullquote">
                “Trabalho com dados para compreender problemas, melhorar processos e apoiar
                decisões. A tecnologia é o meio; as pessoas são o motivo.”
                <cite>Síntese de trabalho</cite>
              </blockquote>

              <dl className="facts">
                {facts.map((fact) => (
                  <div key={fact.label}>
                    <dt>{fact.label}</dt>
                    <dd>
                      {fact.status && <span className="dot dot--success" aria-hidden="true" />}
                      {fact.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            <div
              className="about__body"
              data-reveal
              style={{ "--reveal-delay": 1 } as CSSProperties}
            >
              <p className="about__lead">
                Sou <strong>profissional de dados, com perfil analítico</strong>. Meu
                trabalho começa antes do número: entender o processo, ouvir quem executa a
                rotina e identificar onde a informação se perde.
              </p>
              <p>
                Antes dos dados, desenvolvi jogos 2D na Unity. Depois, minha trajetória
                passou por rotinas financeiras e administrativas; contextos
                em que vi de perto o custo do trabalho manual e a distância entre um sistema
                e as pessoas que precisam usá-lo. Hoje atuo em uma frente que me possibilita
                acompanhar e melhorar indicadores logísticos de transporte, investigando
                resultados e dialogando com áreas parceiras.
              </p>
              <p>
                Uso programação, automação e BI como instrumentos. O objetivo não é
                automatizar por automatizar: é reduzir o esforço operacional para que as
                pessoas tenham mais tempo de analisar, aprender e decidir, ou preferencialmente{" "}
                <strong>gerar valor</strong>. Também estudo LGPD, acessibilidade WCAG e UX
                porque uma solução só gera valor quando é compreensível e confiável para quem
                usa.
              </p>
              <p>
                Ao contrário do que pode parecer a primeiro momento, não me vejo no mercado
                de desenvolvimento, engenharia de dados ou correlatas, me identifico
                fortemente com a análise de dados e tomadas de decisões que ela me
                possibilita.
              </p>

              <ul className="pillars">
                {pillars.map((pillar) => (
                  <li className="pillar" key={pillar.title}>
                    <h3>{pillar.title}</h3>
                    <p>{pillar.body}</p>
                  </li>
                ))}
              </ul>

              <div className="toolbox">
                <p className="toolbox__title">Ferramentas do dia a dia</p>
                <ul className="toolbox__list">
                  {toolbox.map((tool) => (
                    <li key={tool}>
                      <span className="tag">{tool}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          <div className="about__notes">
            <section className="about__note" aria-labelledby="sobre-lgpd-title">
              <h3 id="sobre-lgpd-title">Dado pessoal é responsabilidade.</h3>
              <p>
                Antes de automatizar, pergunto quais dados são realmente necessários,
                por quanto tempo ficam e quem pode acessá-los. Na prática, isso significa
                coletar o mínimo, anonimizar o que não exige identificação e manter dado
                pessoal fora de relatórios por conveniência. Respeitar a LGPD é o que
                sustenta a confiança de quem cede a informação — e confiança também é
                parte do resultado.
              </p>
            </section>

            <section className="about__note" aria-labelledby="sobre-acessibilidade-title">
              <h3 id="sobre-acessibilidade-title">WCAG é o piso. UX é o caminho.</h3>
              <p>
                Uma solução só gera valor quando alcança quem precisa usá-la. Trato a
                WCAG como piso técnico — contraste, navegação por teclado, foco visível,
                texto alternativo — e a UX como a forma de tirar o atrito de quem está do
                outro lado. Aprendi isso ao levar Power Query para uma equipe inteira: o
                obstáculo não era a ferramenta, era a distância entre ela e as pessoas.
              </p>
            </section>

            <section className="about__note" aria-labelledby="sobre-ia-title">
              <h3 id="sobre-ia-title">IA é ferramenta. A responsabilidade é minha.</h3>
              <p>
                Ética vem antes da conveniência: viés, privacidade e transparência entram
                na conversa desde o começo. Uso IA generativa e agentes de IA — como o
                OpenCode e o DeepSeek Harness — para pesquisar, escrever, programar e
                revisar. A ferramenta acelera o caminho, mas não assina o resultado:
                verifico fontes, testo o que entrego e documento as decisões. Já escrevi
                que IA generativa não é neutra, e o argumento vale também para o meu
                próprio uso. Com ou sem IA, a responsabilidade por cada projeto é minha.
              </p>
            </section>
          </div>
        </div>
      </div>
    </section>
  );
}
