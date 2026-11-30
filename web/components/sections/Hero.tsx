import type { CSSProperties } from "react";
import { brand, heroMeta } from "@/content/profile";
import { asset } from "@/lib/asset";
import { ArrowDown, ArrowUpRight } from "@/components/ui/icons";
import { PortraitTilt } from "@/components/ui/PortraitTilt";

/**
 * O hero entra animado, mas **sem esperar hidratação**: a entrada usa
 * `@starting-style` (CSS puro), então o texto é pintado e animado na primeira
 * tela mesmo se o JS demorar. O título tem a animação própria de linha a linha.
 */
export function Hero() {
  return (
    <section className="hero" id="inicio" aria-labelledby="hero-title">
      <div className="container hero__grid">
        <div className="hero__copy">
          <h1 id="hero-title" className="hero__title">
            <span className="line">
              <span>Entendo o fluxo.</span>
            </span>
            <span className="line">
              <span>Leio os dados.</span>
            </span>
            <span className="line">
              <span>Apoio decisões.</span>
            </span>
          </h1>

          <p className="hero__lead" data-reveal style={{ "--reveal-delay": 2 } as CSSProperties}>
            Sou profissional de dados, com perfil analítico. Investigo indicadores,
            compreendo processos e uso <strong>automação e programação</strong> para
            devolver tempo às equipes e apoiar decisões melhores.
          </p>

          <div
            className="hero__actions"
            data-reveal
            style={{ "--reveal-delay": 3 } as CSSProperties}
          >
            <a className="btn btn--primary btn--lg" href="#projetos">
              Explorar projetos
              <ArrowDown />
            </a>
            <a className="btn btn--ghost btn--lg" href="#sobre">
              Sobre mim
              <ArrowUpRight />
            </a>
          </div>

          <p className="hero__meta" data-reveal style={{ "--reveal-delay": 4 } as CSSProperties}>
            <span>{heroMeta.join(" · ")}</span>
            <span>{brand.location}</span>
          </p>
        </div>

        <div
          className="hero__visual"
          data-reveal
          style={{ "--reveal-delay": 2 } as CSSProperties}
        >
          <div className="orbit orbit--1" aria-hidden="true">
            <span className="orbit__node" />
          </div>
          <div className="orbit orbit--2" aria-hidden="true">
            <span className="orbit__node" />
          </div>

          <div className="hero__tilt">
            <PortraitTilt>
              <figure className="portrait" id="portrait">
              <span className="portrait__ticks" aria-hidden="true">
                <i />
                <i />
                <i />
                <i />
              </span>
              <div className="portrait__top">
                <span>Fig. 01 — marca pessoal</span>
                <span>{brand.year}</span>
              </div>
              <div className="portrait__imgwrap">
                <img
                  className="portrait__img"
                  src={asset("/assets/brand/guto-mark.svg")}
                  alt="Retrato estilizado de Gustavo em azul celeste, envolvido por um anel orbital"
                  width={420}
                  height={420}
                  fetchPriority="high"
                />
              </div>
              <figcaption className="portrait__bottom">
                <span className="brand__word">
                  {brand.word}
                  <span>{brand.wordAccent}</span>
                </span>
                <em>Portfólio / {brand.year}</em>
              </figcaption>
            </figure>
            </PortraitTilt>
          </div>
        </div>
      </div>
    </section>
  );
}
