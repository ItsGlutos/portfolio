"use client";

import { useEffect, useId, useRef, useState, type MouseEvent } from "react";
import { createPortal } from "react-dom";
import { ArrowRight, InfoIcon, MonitorIcon } from "@/components/ui/icons";

/**
 * CTA de um case em destaque.
 *
 * Quando `notice` vem preenchido (PagFlow), o link é interceptado no celular
 * por um `<dialog>` nativo: a prévia é uma janela de desktop e encolheria até
 * ficar ilegível. Sem `notice` (Frete Líquido), o link externo — o GitHub
 * Pages — abre direto em nova aba, inclusive no celular.
 */

export type CtaNotice = {
  hint: string;
  label: string;
  title: string;
  body: string;
  confirm: string;
  cancel: string;
};

/** Abaixo disto a janela de 1280 px já não é utilizável. */
const MOBILE_QUERY = "(max-width: 900px)";

type ProjectCtaProps = {
  href: string;
  label: string;
  projectTitle: string;
  notice?: CtaNotice;
};

export function ProjectCta({ href, label, projectTitle, notice }: ProjectCtaProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const linkRef = useRef<HTMLAnchorElement>(null);
  const [mounted, setMounted] = useState(false);
  const titleId = useId();
  const bodyId = useId();

  useEffect(() => setMounted(true), []);

  function intercept(event: MouseEvent<HTMLAnchorElement>) {
    if (!notice || !window.matchMedia(MOBILE_QUERY).matches) return;

    /* Sem `showModal` (Safari < 15.4) o link segue o caminho normal: melhor
       abrir a demo sem aviso do que impedir o clique e não mostrar nada. */
    const dialog = dialogRef.current;
    if (!dialog || typeof dialog.showModal !== "function") return;

    event.preventDefault();
    dialog.showModal();
    /* Foco no próprio diálogo (não no X): sem anel de foco que parece
       "selecionado" em quem abriu tocando na tela. */
    dialog.focus({ preventScroll: true });
  }

  function close() {
    dialogRef.current?.close();
  }

  function openAnyway() {
    close();
    /* `showModal` tira a ativação do usuário do link: abrir aqui é explícito. */
    window.open(href, "_blank", "noopener,noreferrer");
  }

  return (
    <>
      <a
        ref={linkRef}
        className="project__cta"
        href={href}
        target="_blank"
        rel="noopener"
        onClick={intercept}
      >
        {label}
        <span className="sr-only">do {projectTitle}</span>
        <ArrowRight className="project__cta-arrow" strokeWidth={2} />
        <span className="sr-only">(abre em uma nova aba)</span>
      </a>

      {notice && (
        <p className="project__notice">
          <InfoIcon />
          <span>{notice.hint}</span>
        </p>
      )}

      {notice &&
        mounted &&
        createPortal(
          <dialog
            ref={dialogRef}
            className="pagflow-dialog"
            tabIndex={-1}
            aria-labelledby={titleId}
            aria-describedby={bodyId}
            onClose={() => linkRef.current?.focus({ preventScroll: true })}
            /* Clique no ::backdrop cai no próprio <dialog>: fecha como um X. */
            onClick={(event) => {
              if (event.target === dialogRef.current) close();
            }}
          >
            <div className="pagflow-dialog__inner">
              <div className="pagflow-dialog__head">
                <span className="pagflow-dialog__icon" aria-hidden="true">
                  <MonitorIcon />
                </span>
                <p className="pagflow-dialog__label">{notice.label}</p>
                <button
                  className="pagflow-dialog__close icon-btn"
                  type="button"
                  aria-label="Fechar aviso"
                  onClick={close}
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={1.8}
                    strokeLinecap="round"
                    aria-hidden="true"
                    focusable="false"
                  >
                    <path d="M6 6l12 12M18 6L6 18" />
                  </svg>
                </button>
              </div>

              <h2 id={titleId}>{notice.title}</h2>
              <p id={bodyId}>{notice.body}</p>

              <div className="pagflow-dialog__actions">
                <button className="btn btn--primary btn--block" type="button" onClick={openAnyway}>
                  {notice.confirm}
                  <ArrowRight />
                </button>
                <button className="btn btn--ghost btn--block" type="button" onClick={close}>
                  {notice.cancel}
                </button>
              </div>
            </div>
          </dialog>,
          document.body,
        )}
    </>
  );
}
