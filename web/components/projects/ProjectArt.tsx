import type { ReadingProject, StandardProject } from "@/content/projects";
import styles from "./ProjectsCatalog.module.css";

/** Arte do cartão de leitura: duas listas unidas por uma seta (ETL). */
function MergeArt() {
  return (
    <svg className={styles.readingArt} viewBox="0 0 300 190" aria-hidden="true" focusable="false">
      <g stroke="#24445f" strokeWidth="1" opacity=".5">
        <path d="M12 158h276M12 34h276" />
      </g>
      <g fill="#16324f">
        <rect x="16" y="52" width="88" height="9" rx="4.5" />
        <rect x="16" y="70" width="60" height="9" rx="4.5" />
        <rect x="16" y="88" width="96" height="9" rx="4.5" />
        <rect x="16" y="106" width="52" height="9" rx="4.5" />
        <rect x="16" y="124" width="76" height="9" rx="4.5" />
      </g>
      <path d="M126 88h28" stroke="#55ceff" strokeWidth="1.5" strokeLinecap="round" />
      <path
        d="M149 82l7 6-7 6"
        fill="none"
        stroke="#55ceff"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <g fill="#2a567f">
        <rect x="170" y="52" width="112" height="9" rx="4.5" />
        <rect x="170" y="70" width="112" height="9" rx="4.5" />
        <rect x="170" y="88" width="112" height="9" rx="4.5" />
        <rect x="170" y="106" width="112" height="9" rx="4.5" />
        <rect x="170" y="124" width="112" height="9" rx="4.5" />
      </g>
      <circle cx="264" cy="146" r="9" fill="#0d2137" stroke="#55ceff" strokeWidth="1.3" />
      <path
        d="M259.5 146l3.2 3.4 6-6.8"
        fill="none"
        stroke="#55ceff"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/** Arte do cartão de leitura: grafo de relações com dois nós acesos. */
function GraphArt() {
  return (
    <svg className={styles.readingArt} viewBox="0 0 300 190" aria-hidden="true" focusable="false">
      <g stroke="#24445f" strokeWidth="1" opacity=".5">
        <path d="M12 158h276M12 34h276" />
      </g>
      <path d="M150 40v112" stroke="#24445f" strokeWidth="1" strokeDasharray="4 5" opacity=".5" />
      <g fill="none" stroke="#24445f" strokeWidth="1.2" opacity=".75">
        <path d="M42 74l38-14 34 30-24 34-40-8z" />
        <path d="M80 60l52 30M114 90l-16 34M80 136l40 8" />
        <path d="M186 84l34-12 36 22M220 72l30 22M196 108l54-14M250 94l-6 32M244 126l-48 18" />
      </g>
      <g fill="#16324f" stroke="#2a567f" strokeWidth="1.1">
        <circle cx="42" cy="74" r="5.5" />
        <circle cx="80" cy="60" r="5.5" />
        <circle cx="114" cy="90" r="5.5" />
        <circle cx="80" cy="136" r="5.5" />
        <circle cx="120" cy="130" r="5.5" />
        <circle cx="220" cy="72" r="5.5" />
        <circle cx="250" cy="94" r="5.5" />
        <circle cx="244" cy="126" r="5.5" />
        <circle cx="196" cy="144" r="5.5" />
      </g>
      <circle cx="186" cy="84" r="13" fill="none" stroke="#55ceff" strokeWidth="1" opacity=".45" />
      <circle cx="186" cy="84" r="6" fill="#55ceff" />
      <circle cx="196" cy="108" r="6" fill="#55ceff" opacity=".45" />
    </svg>
  );
}

/** Arte do cartão padrão: barras de meta com linha de referência. */
function KpiArt() {
  return (
    <svg
      className={styles.fillArt}
      viewBox="0 0 400 250"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
      focusable="false"
    >
      <g stroke="#24445f" strokeWidth="1" opacity=".55">
        <path d="M0 190h400M0 140h400M0 90h400M0 40h400" />
      </g>
      <g fill="#1d4467">
        <rect x="38" y="92" width="28" height="98" rx="3" />
        <rect x="80" y="74" width="28" height="116" rx="3" />
        <rect x="122" y="60" width="28" height="130" rx="3" />
        <rect x="164" y="84" width="28" height="106" rx="3" />
        <rect x="206" y="116" width="28" height="74" rx="3" />
        <rect x="248" y="132" width="28" height="58" rx="3" />
        <rect x="290" y="104" width="28" height="86" rx="3" />
        <rect x="332" y="66" width="28" height="124" rx="3" />
      </g>
      <path
        d="M24 120h352"
        stroke="#55ceff"
        strokeWidth="1.3"
        strokeDasharray="5 5"
        strokeOpacity=".7"
      />
      <circle cx="178" cy="84" r="4" fill="#55ceff" />
    </svg>
  );
}

/** Arte do cartão padrão: série temporal com dois pontos de atenção. */
function AutomationArt() {
  return (
    <svg
      className={styles.fillArt}
      viewBox="0 0 400 250"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
      focusable="false"
    >
      <g stroke="#24445f" strokeWidth="1" opacity=".55">
        <path d="M0 196h400M0 146h400M0 96h400" />
      </g>
      <path
        d="M16 146h112l16-26 14 52 18-78 16 90 14-38h124"
        fill="none"
        stroke="#55ceff"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <g fill="#55ceff">
        <circle cx="158" cy="94" r="3.2" />
        <circle cx="190" cy="184" r="3.2" />
      </g>
    </svg>
  );
}

export function ReadingArt({ art }: { art: ReadingProject["art"] }) {
  return art === "merge" ? <MergeArt /> : <GraphArt />;
}

export function StandardArt({ art }: { art: StandardProject["art"] }) {
  return art === "kpi" ? <KpiArt /> : <AutomationArt />;
}
