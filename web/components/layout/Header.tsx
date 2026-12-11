"use client";

import { useEffect, useRef, useState } from "react";
import { HeaderGlass } from "@/components/layout/HeaderGlass";
import { brand, nav, socials } from "@/content/profile";
import { asset } from "@/lib/asset";
import { cn } from "@/lib/cn";
import { ArrowUpRight, ChevronRight, CloseIcon, MenuIcon } from "@/components/ui/icons";

const SECTION_IDS = ["sobre", "projetos", "contato"] as const;

export function Header() {
  const [open, setOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const desktopNavRef = useRef<HTMLElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const navRef = useRef<HTMLDivElement>(null);

  /* Header denso depois de 8px de rolagem. A classe é escrita no DOM para
     não re-renderizar o Glass (e refitar a lente) a cada limiar de scroll. */
  useEffect(() => {
    let ticking = false;
    const update = () => {
      headerRef.current?.classList.toggle("is-scrolled", window.scrollY > 8);
      ticking = false;
    };
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  /* Scroll spy: marca a seção visível no menu sem estado React. */
  useEffect(() => {
    const sections = SECTION_IDS.map((id) => document.getElementById(id)).filter(
      (section): section is HTMLElement => Boolean(section),
    );
    if (!sections.length || !("IntersectionObserver" in window)) return;

    const setActive = (href: string) => {
      desktopNavRef.current
        ?.querySelectorAll<HTMLAnchorElement>("a[href^='#']")
        .forEach((link) => {
          if (link.getAttribute("href") === href) link.setAttribute("aria-current", "true");
          else link.removeAttribute("aria-current");
        });
    };

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(`#${entry.target.id}`);
        }
      },
      { rootMargin: "-45% 0px -45% 0px", threshold: 0 },
    );
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  /* Menu mobile: trava rolagem, isola o resto da página e devolve o foco.
     No iOS, `overflow: hidden` no body não trava nada: o body vira fixo com
     `top: -scrollY` (o CSS de `.no-scroll` cuida do resto) e a posição volta
     no fechamento, sem pular para o topo. */
  useEffect(() => {
    if (!open) return;

    const main = document.getElementById("conteudo");
    const footer = document.querySelector<HTMLElement>(".site-footer");
    const scrollY = window.scrollY;

    main?.setAttribute("inert", "");
    footer?.setAttribute("inert", "");
    document.body.style.top = scrollY ? `-${scrollY}px` : "0px";
    document.body.classList.add("no-scroll");

    /* O foco vai para o painel, não para o primeiro link: o leitor de tela
       anuncia o menu igual, o teclado começa do topo, e quem abriu com o dedo
       não vê um anel de foco que parece "item selecionado". */
    navRef.current?.focus({ preventScroll: true });

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus({ preventScroll: true });
      }
    };

    const onPointerDown = (event: PointerEvent) => {
      const target = event.target as Node;
      if (navRef.current?.contains(target) || toggleRef.current?.contains(target)) {
        return;
      }
      setOpen(false);
    };

    const onResize = () => {
      if (window.innerWidth > 720) setOpen(false);
    };

    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("resize", onResize);

    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("resize", onResize);
      main?.removeAttribute("inert");
      footer?.removeAttribute("inert");
      document.body.classList.remove("no-scroll");
      document.body.style.top = "";
      window.scrollTo({ top: scrollY, left: 0, behavior: "instant" });
    };
  }, [open]);

  return (
    <>
      <header ref={headerRef} className={cn("site-header", open && "is-menu-open")}>
        <div className="container header__shell">
          <HeaderGlass className="header__glass">
            <div className="header__inner">
              <a
                className="brand"
                href="#inicio"
                aria-label={`${brand.word}${brand.wordAccent} — voltar ao início`}
              >
                <img
                  className="brand__tile"
                  src={asset("/assets/brand/guto-logo.svg")}
                  alt=""
                  width={32}
                  height={32}
                />
                <span className="brand__word">
                  {brand.word}
                  <span>{brand.wordAccent}</span>
                </span>
              </a>

              <nav ref={desktopNavRef} className="nav" aria-label="Navegação principal">
                {nav.map((item) => (
                  <a key={item.href} className="nav__link" href={item.href}>
                    {item.label}
                  </a>
                ))}
              </nav>

              <div className="header__actions">
                <span className="status">
                  <span className="status__dot" aria-hidden="true" />
                  Disponível
                </span>

                <a className="btn btn--primary header__cta" href="#contato">
                  Vamos conversar
                  <ArrowUpRight />
                </a>

                <button
                  ref={toggleRef}
                  className="icon-btn menu-toggle"
                  type="button"
                  aria-expanded={open}
                  aria-controls="mobile-nav"
                  aria-label={open ? "Fechar menu" : "Abrir menu"}
                  onClick={() => setOpen((value) => !value)}
                >
                  <MenuIcon className="icon-menu" />
                  <CloseIcon className="icon-close" />
                </button>
              </div>
            </div>
          </HeaderGlass>
        </div>
      </header>

      <div
        className={cn("mobile-nav", open && "is-open")}
        id="mobile-nav"
        ref={navRef}
        tabIndex={-1}
        onClick={(event) => {
          if ((event.target as HTMLElement).closest("a")) setOpen(false);
        }}
      >
        <nav aria-label="Navegação mobile">
          {nav.map((item) => (
            <a key={item.href} className="mobile-nav__link" href={item.href}>
              {item.label}
              <ChevronRight />
            </a>
          ))}
          <a
            className="mobile-nav__link"
            href={socials.linkedin.href}
            target="_blank"
            rel="noopener noreferrer"
          >
            LinkedIn
            <ArrowUpRight />
          </a>
          <a className="btn btn--primary btn--block" href={`mailto:${brand.email}`}>
            Vamos conversar
          </a>

          <div className="mobile-nav__foot">
            <p>{brand.tagline}</p>
            <a href={`mailto:${brand.email}`}>{brand.email}</a>
          </div>
        </nav>
      </div>
    </>
  );
}
