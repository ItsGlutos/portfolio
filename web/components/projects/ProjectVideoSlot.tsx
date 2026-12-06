import type { ProjectVideo } from "@/content/projects";
import { asset } from "@/lib/asset";

/**
 * Espaço do vídeo de demonstração de um case.
 *
 * Enquanto `video.src` não existir, o slot mostra o estado "em breve" — sem
 * quebrar o layout nem pedir um arquivo que ainda não foi gravado. Basta
 * preencher `src` (e, se quiser, `poster`) em `content/projects.ts` para o
 * player nativo aparecer no mesmo lugar.
 */
export function ProjectVideoSlot({ video, title }: { video: ProjectVideo; title: string }) {
  const src = video.src;
  const poster = video.poster;

  return (
    <figure className="project__video">
      <div className="project__video-inner">
        <figcaption className="project__video-copy">
          <p className="project__video-kicker">Demonstração</p>
          <p className="project__video-title">{video.label}</p>
          <p className="project__video-note">{video.note}</p>
          <p className="project__video-status" data-pending={!src}>
            <span className="project__video-status-dot" aria-hidden="true" />
            {src ? "Disponível" : "Em breve"}
          </p>
        </figcaption>

        <div className="project__video-frame" data-pending={!src}>
          {src ? (
            <video
              className="project__video-media"
              controls
              playsInline
              preload="metadata"
              poster={poster ? asset(poster) : undefined}
              aria-label={`${video.label} do ${title}`}
            >
              <source src={asset(src)} type="video/mp4" />
              Seu navegador não reproduz este vídeo.
            </video>
          ) : (
            <span className="project__video-play" aria-hidden="true">
              <svg viewBox="0 0 24 24" focusable="false">
                <path d="M9 6.4 18 12l-9 5.6z" fill="currentColor" />
              </svg>
            </span>
          )}
        </div>
      </div>
    </figure>
  );
}
