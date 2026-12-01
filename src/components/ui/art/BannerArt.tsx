import type { ReactNode } from "react";
import { CategoryBadge } from "./BadgeArt";

export type BannerArtVariant =
  | "hero"
  | "0-daraja"
  | "kiberxavfsizlik-asoslari"
  | "veb-xavfsizlik"
  | "tarmoq-asoslari"
  | "raqamli-hayot"
  | "kiber-izquvar"
  | "learn"
  | "mashq"
  | "greeting"
  | "auth"
  | "step-learn"
  | "step-practice"
  | "step-compete"
  | "qopqon";

function YurtMark({ x, y, scale = 1, accent = "var(--color-accent)" }: { x: number; y: number; scale?: number; accent?: string }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      {/* Base dome */}
      <path
        d="M8 46 L14 24 C17 14 28 8 40 8 C52 8 63 14 66 24 L72 46 Z"
        fill="var(--color-header)"
        stroke={accent}
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      {/* Roof ribs / kerege lattice */}
      <path
        d="M14 26 H66 M26 12 L22 46 M54 12 L58 46 M40 8 V26"
        stroke="var(--color-line-strong)"
        strokeWidth="1.6"
      />
      {/* Doorway */}
      <path
        d="M32 46 V32 C32 29.8 33.8 28 36 28 H44 C46.2 28 48 29.8 48 32 V46"
        fill="var(--color-deep)"
        stroke={accent}
        strokeWidth="2"
      />
      {/* Shanyrak crown */}
      <ellipse cx="40" cy="8" rx="8" ry="2.6" fill="var(--color-deep)" stroke={accent} strokeWidth="2" />
    </g>
  );
}

function renderBannerScene(variant: BannerArtVariant): ReactNode {
  switch (variant) {
    case "0-daraja":
      return (
        <>
          <rect width="480" height="220" fill="var(--color-deep)" />
          {/* Distant mountain silhouettes */}
          <path d="M0 175 L85 95 L165 148 L240 66 L345 138 L420 88 L480 124 V220 H0 Z" fill="var(--color-card)" />
          <path d="M0 192 L120 128 L225 170 L330 112 L480 168 V220 H0 Z" fill="var(--color-header)" />
          {/* Network guide path climbing across the ridge */}
          <path
            d="M72 164 L148 134 L240 144 L318 98 L404 114"
            fill="none"
            stroke="var(--color-accent)"
            strokeWidth="2.4"
            strokeDasharray="5 5"
          />
          {[
            [72, 164],
            [148, 134],
            [318, 98],
            [404, 114],
          ].map(([cx, cy], idx) => (
            <g key={idx}>
              <circle cx={cx} cy={cy} r="7" fill="var(--color-deep)" stroke="var(--color-accent)" strokeWidth="2.2" />
              <circle cx={cx} cy={cy} r="2.6" fill={idx < 2 ? "var(--color-accent)" : "var(--color-info)"} />
            </g>
          ))}
          {/* Centered CyberYurt base camp so narrow side panels never clip it */}
          <YurtMark x={196} y={114} scale={1.12} />
          <path d="M40 202 H440" stroke="var(--color-line-strong)" strokeWidth="1.4" />
        </>
      );

    case "kiberxavfsizlik-asoslari":
      return (
        <>
          <rect width="480" height="220" fill="var(--color-deep)" />
          {/* Centered geometric radar / telemetry rings */}
          <circle cx="240" cy="110" r="88" stroke="var(--color-line)" strokeWidth="1.5" />
          <circle cx="240" cy="110" r="56" stroke="var(--color-line-strong)" strokeWidth="1.5" strokeDasharray="4 5" />
          {/* Mountain skyline */}
          <path d="M0 184 L96 116 L186 156 L284 96 L388 152 L480 118 V220 H0 Z" fill="var(--color-card)" />
          {/* Side telemetry links */}
          <path d="M48 110 H186 M294 110 H432" fill="none" stroke="var(--color-info)" strokeWidth="2.2" strokeDasharray="5 5" />
          <circle cx="132" cy="110" r="5" fill="var(--color-accent)" />
          <circle cx="348" cy="110" r="5" fill="var(--color-warn)" />
          {/* Centered shield */}
          <path
            d="M240 44 L294 66 V112 C294 146 270 172 240 186 C210 172 186 146 186 112 V66 Z"
            fill="var(--color-header)"
            stroke="var(--color-info)"
            strokeWidth="2.6"
          />
          <path
            d="M240 64 L276 79 V110 C276 134 260 152 240 163 C220 152 204 134 204 110 V79 Z"
            fill="var(--color-deep)"
            stroke="var(--color-accent)"
            strokeWidth="2"
          />
          <path
            d="M224 112 L235 123 L258 98"
            fill="none"
            stroke="var(--color-accent)"
            strokeWidth="3.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </>
      );

    case "veb-xavfsizlik":
      return (
        <>
          <rect width="480" height="220" fill="var(--color-deep)" />
          {/* Subtle architectural blueprint grid */}
          <path
            d="M0 55 H480 M0 110 H480 M0 165 H480 M80 0 V220 M160 0 V220 M240 0 V220 M320 0 V220 M400 0 V220"
            stroke="var(--color-line)"
            strokeOpacity="0.35"
            strokeWidth="1"
          />
          {/* Distant horizon peaks */}
          <path d="M0 190 L92 132 L188 168 L302 108 L408 156 L480 124 V220 H0 Z" fill="var(--color-card)" />
          {/* Main browser / HTTP inspection window */}
          <rect x="76" y="42" width="222" height="136" rx="8" fill="var(--color-terminal)" stroke="var(--color-info)" strokeWidth="2.2" />
          <rect x="76" y="42" width="222" height="28" rx="8" fill="var(--color-header)" />
          <path d="M76 70 H298" stroke="var(--color-line-strong)" strokeWidth="1.4" />
          {/* Window dots + HTTPS address pill */}
          <circle cx="94" cy="56" r="3.6" fill="var(--color-bad)" />
          <circle cx="107" cy="56" r="3.6" fill="var(--color-warn)" />
          <circle cx="120" cy="56" r="3.6" fill="var(--color-accent)" />
          <rect x="136" y="49" width="144" height="14" rx="4" fill="var(--color-deep)" stroke="var(--color-line-strong)" strokeWidth="1.2" />
          <rect x="142" y="53" width="6" height="6" rx="1.5" fill="var(--color-accent)" />
          <path d="M154 56 H244" stroke="var(--color-ink-muted)" strokeWidth="2" strokeLinecap="round" />
          {/* Request / Response header bars inside browser */}
          <rect x="92" y="84" width="64" height="14" rx="3" fill="var(--color-info)" fillOpacity="0.28" stroke="var(--color-info)" strokeWidth="1.3" />
          <path d="M100 91 H148" stroke="var(--color-ink)" strokeWidth="2" strokeLinecap="round" />
          <path d="M168 91 H276" stroke="var(--color-line-strong)" strokeWidth="2.4" strokeLinecap="round" />
          <rect x="92" y="108" width="188" height="24" rx="4" fill="var(--color-header)" stroke="var(--color-line-strong)" strokeWidth="1.2" />
          <path d="M104 120 H176" stroke="var(--color-accent)" strokeWidth="2.4" strokeLinecap="round" />
          <path d="M188 120 H264" stroke="var(--color-ink-subtle)" strokeWidth="2.2" strokeLinecap="round" />
          {/* Safe code brackets + cookie pill */}
          <path d="M104 148 L96 156 L104 164 M124 148 L132 156 L124 164" fill="none" stroke="var(--color-info)" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M117 146 L111 166" stroke="var(--color-accent)" strokeWidth="2" strokeLinecap="round" />
          <rect x="148" y="148" width="58" height="16" rx="8" fill="var(--color-card)" stroke="var(--color-accent)" strokeWidth="1.6" />
          <circle cx="158" cy="156" r="2.4" fill="var(--color-accent)" />
          <path d="M166 156 H196" stroke="var(--color-ink-muted)" strokeWidth="2" strokeLinecap="round" />
          {/* Request stream into protective web filter gate */}
          <path d="M298 96 H344" stroke="var(--color-accent)" strokeWidth="2.4" strokeDasharray="5 4" />
          <path d="M298 134 H336 L326 150" fill="none" stroke="var(--color-bad)" strokeWidth="2.2" strokeDasharray="4 4" />
          <circle cx="326" cy="150" r="4.5" fill="var(--color-bad)" />
          {/* Hexagonal web filter / WAF shield */}
          <path
            d="M378 60 L414 78 V124 L378 144 L342 124 V78 Z"
            fill="var(--color-header)"
            stroke="var(--color-accent)"
            strokeWidth="2.4"
            strokeLinejoin="round"
          />
          <rect x="366" y="96" width="24" height="20" rx="4" fill="var(--color-deep)" stroke="var(--color-accent)" strokeWidth="2" />
          <path d="M371 96 V89 C371 84.5 374.2 81 378 81 C381.8 81 385 84.5 385 89 V96" fill="none" stroke="var(--color-accent)" strokeWidth="2.2" strokeLinecap="round" />
          <circle cx="378" cy="106" r="2.6" fill="var(--color-accent)" />
          {/* Clean traffic line exiting right */}
          <path d="M414 102 H452" stroke="var(--color-info)" strokeWidth="2.4" />
          <circle cx="446" cy="102" r="4.5" fill="var(--color-accent)" />
        </>
      );

    case "tarmoq-asoslari":
      return (
        <>
          <rect width="480" height="220" fill="var(--color-deep)" />
          {/* Concentric routing rings */}
          <circle cx="240" cy="110" r="94" stroke="var(--color-line)" strokeOpacity="0.65" strokeWidth="1.4" />
          <circle cx="240" cy="110" r="62" stroke="var(--color-line-strong)" strokeWidth="1.4" strokeDasharray="5 5" />
          {/* Twin mountain skyline */}
          <path d="M0 192 L106 126 L204 166 L316 110 L422 158 L480 132 V220 H0 Z" fill="var(--color-card)" />
          <path d="M0 206 L154 156 L268 188 L378 142 L480 184 V220 H0 Z" fill="var(--color-header)" />
          {/* Packet route links from center router to 6 perimeter nodes */}
          <path
            d="M240 110 L124 62 M240 110 L108 148 M240 110 L240 36 M240 110 L356 62 M240 110 L374 148 M240 110 L240 184"
            stroke="var(--color-info)"
            strokeWidth="2"
            strokeDasharray="5 4"
          />
          {/* Active high-priority route */}
          <path d="M124 62 L240 110 L356 62" fill="none" stroke="var(--color-accent)" strokeWidth="2.4" />
          {/* Travelling packet markers */}
          <rect x="174" y="80" width="14" height="8" rx="3" fill="var(--color-accent)" transform="rotate(22 181 84)" />
          <rect x="294" y="80" width="14" height="8" rx="3" fill="var(--color-warn)" transform="rotate(-22 301 84)" />
          <circle cx="176" cy="129" r="4" fill="var(--color-info)" />
          <circle cx="308" cy="129" r="4" fill="var(--color-accent)" />
          {/* Top DNS diamond node */}
          <path d="M240 22 L254 36 L240 50 L226 36 Z" fill="var(--color-header)" stroke="var(--color-info)" strokeWidth="2.2" />
          <circle cx="240" cy="36" r="3" fill="var(--color-accent)" />
          {/* Left-top client node */}
          <rect x="108" y="48" width="32" height="28" rx="5" fill="var(--color-header)" stroke="var(--color-accent)" strokeWidth="2.2" />
          <path d="M116 58 H132 M116 66 H128" stroke="var(--color-ink-muted)" strokeWidth="2" strokeLinecap="round" />
          {/* Right-top server stack node */}
          <rect x="340" y="46" width="32" height="32" rx="5" fill="var(--color-header)" stroke="var(--color-warn)" strokeWidth="2.2" />
          <path d="M348 56 H364 M348 64 H364 M348 72 H360" stroke="var(--color-warn)" strokeWidth="2" strokeLinecap="round" />
          {/* Left-bottom Wi-Fi signal node */}
          <circle cx="108" cy="148" r="16" fill="var(--color-header)" stroke="var(--color-info)" strokeWidth="2" />
          <path d="M100 146 C104 141 112 141 116 146 M103 151 C106 148 110 148 113 151" fill="none" stroke="var(--color-accent)" strokeWidth="2" strokeLinecap="round" />
          <circle cx="108" cy="155" r="2" fill="var(--color-accent)" />
          {/* Right-bottom firewall node */}
          <rect x="358" y="134" width="32" height="28" rx="5" fill="var(--color-header)" stroke="var(--color-info)" strokeWidth="2" />
          <path d="M366 144 H382 M366 152 H382 M374 138 V158" stroke="var(--color-line-strong)" strokeWidth="1.8" />
          {/* Bottom terminal / packet capture node */}
          <circle cx="240" cy="184" r="12" fill="var(--color-header)" stroke="var(--color-accent)" strokeWidth="2" />
          <circle cx="240" cy="184" r="4" fill="var(--color-info)" />
          {/* Central hexagonal router hub */}
          <path
            d="M240 76 L270 93 V127 L240 144 L210 127 V93 Z"
            fill="var(--color-header)"
            stroke="var(--color-accent)"
            strokeWidth="2.6"
            strokeLinejoin="round"
          />
          <path
            d="M240 90 L258 100 V120 L240 130 L222 120 V100 Z"
            fill="var(--color-deep)"
            stroke="var(--color-info)"
            strokeWidth="1.8"
          />
          <circle cx="240" cy="110" r="6" fill="var(--color-accent)" />
        </>
      );

    case "raqamli-hayot":
      return (
        <>
          <rect width="480" height="220" fill="var(--color-deep)" />
          {/* Calm stepped mountain ridge */}
          <path d="M0 186 L96 130 L190 162 L292 104 L394 148 L480 122 V220 H0 Z" fill="var(--color-card)" />
          <path d="M0 202 L148 158 L240 176 L346 146 L480 186 V220 H0 Z" fill="var(--color-header)" />
          {/* Protective yurt-ribbed privacy dome overarching the center */}
          <path
            d="M116 178 C116 96 168 42 240 42 C312 42 364 96 364 178"
            fill="none"
            stroke="var(--color-accent)"
            strokeWidth="2.4"
            strokeDasharray="6 5"
          />
          <path
            d="M148 178 C148 114 186 70 240 70 C294 70 332 114 332 178"
            fill="none"
            stroke="var(--color-line-strong)"
            strokeWidth="1.5"
          />
          {/* Central digital profile & device card */}
          <rect x="184" y="62" width="112" height="114" rx="10" fill="var(--color-header)" stroke="var(--color-info)" strokeWidth="2.4" />
          <rect x="196" y="74" width="88" height="16" rx="4" fill="var(--color-deep)" />
          <circle cx="206" cy="82" r="3" fill="var(--color-accent)" />
          <path d="M216 82 H274" stroke="var(--color-ink-muted)" strokeWidth="2.2" strokeLinecap="round" />
          {/* Geometric avatar emblem + privacy shield */}
          <circle cx="240" cy="116" r="17" fill="var(--color-deep)" stroke="var(--color-accent)" strokeWidth="2" />
          <path d="M232 116 L238 122 L249 110" fill="none" stroke="var(--color-accent)" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M206 148 H274 M218 160 H262" stroke="var(--color-line-strong)" strokeWidth="2.4" strokeLinecap="round" />
          {/* Left signal / fake-message caution diamond */}
          <path d="M116 112 H184" stroke="var(--color-warn)" strokeWidth="2" strokeDasharray="4 4" />
          <path d="M92 88 L116 112 L92 136 L68 112 Z" fill="var(--color-header)" stroke="var(--color-warn)" strokeWidth="2.4" />
          <path d="M92 103 V114" stroke="var(--color-warn)" strokeWidth="2.8" strokeLinecap="round" />
          <circle cx="92" cy="121" r="2.2" fill="var(--color-warn)" />
          {/* Right verified privacy lock tile */}
          <path d="M296 112 H364" stroke="var(--color-info)" strokeWidth="2" strokeDasharray="4 4" />
          <rect x="364" y="88" width="48" height="48" rx="10" fill="var(--color-header)" stroke="var(--color-accent)" strokeWidth="2.2" />
          <rect x="378" y="110" width="20" height="16" rx="3" fill="var(--color-deep)" stroke="var(--color-info)" strokeWidth="2" />
          <path d="M382 110 V104 C382 100.5 384.6 98 388 98 C391.4 98 394 100.5 394 104 V110" fill="none" stroke="var(--color-info)" strokeWidth="2" strokeLinecap="round" />
          {/* Top shanyrak crown accent */}
          <ellipse cx="240" cy="42" rx="12" ry="4" fill="var(--color-deep)" stroke="var(--color-accent)" strokeWidth="2" />
        </>
      );

    case "kiber-izquvar":
      return (
        <>
          <rect width="480" height="220" fill="var(--color-deep)" />
          {/* Investigative coordinate grid */}
          <path
            d="M0 44 H480 M0 88 H480 M0 132 H480 M0 176 H480 M60 0 V220 M120 0 V220 M180 0 V220 M240 0 V220 M300 0 V220 M360 0 V220 M420 0 V220"
            stroke="var(--color-line)"
            strokeOpacity="0.35"
            strokeWidth="1"
          />
          {/* Mountain ridge */}
          <path d="M0 192 L114 134 L216 170 L328 118 L434 162 L480 138 V220 H0 Z" fill="var(--color-card)" />
          {/* Evidence hex & timeline strip */}
          <rect x="64" y="64" width="352" height="92" rx="8" fill="var(--color-terminal)" stroke="var(--color-line-strong)" strokeWidth="2" />
          <path d="M84 90 H164 M84 110 H148 M84 130 H172" stroke="var(--color-ink-subtle)" strokeWidth="2.4" strokeLinecap="round" />
          <path d="M308 90 H396 M318 110 H384 M302 130 H396" stroke="var(--color-ink-subtle)" strokeWidth="2.4" strokeLinecap="round" />
          {/* Highlighted evidence bytes in the center */}
          <rect x="198" y="84" width="84" height="14" rx="3" fill="var(--color-warn)" fillOpacity="0.24" stroke="var(--color-warn)" strokeWidth="1.4" />
          <path d="M208 91 H272" stroke="var(--color-warn)" strokeWidth="2.4" strokeLinecap="round" />
          <rect x="198" y="106" width="84" height="14" rx="3" fill="var(--color-accent)" fillOpacity="0.2" stroke="var(--color-accent)" strokeWidth="1.4" />
          <path d="M208 113 H262" stroke="var(--color-accent)" strokeWidth="2.4" strokeLinecap="round" />
          <path d="M204 132 H276" stroke="var(--color-info)" strokeWidth="2.4" strokeLinecap="round" />
          {/* Connected clue pins above & below */}
          <path d="M118 42 L200 72 M362 42 L282 74 M134 182 L212 146" stroke="var(--color-warn)" strokeWidth="1.8" strokeDasharray="4 4" />
          <circle cx="118" cy="42" r="7" fill="var(--color-header)" stroke="var(--color-warn)" strokeWidth="2.2" />
          <circle cx="362" cy="42" r="7" fill="var(--color-header)" stroke="var(--color-accent)" strokeWidth="2.2" />
          <circle cx="134" cy="182" r="7" fill="var(--color-header)" stroke="var(--color-info)" strokeWidth="2.2" />
          {/* Large central inspection lens */}
          <circle cx="240" cy="108" r="54" fill="var(--color-deep)" fillOpacity="0.28" stroke="var(--color-info)" strokeWidth="3.2" />
          <circle cx="240" cy="108" r="44" stroke="var(--color-accent)" strokeWidth="1.6" strokeDasharray="5 5" />
          {/* Crosshair ticks */}
          <path d="M240 50 V62 M240 154 V166 M182 108 H194 M286 108 H298" stroke="var(--color-accent)" strokeWidth="2.2" strokeLinecap="round" />
          {/* Magnifier handle */}
          <path d="M280 148 L314 182" stroke="var(--color-info)" strokeWidth="7" strokeLinecap="round" />
          <path d="M280 148 L314 182" stroke="var(--color-accent)" strokeWidth="2.2" strokeLinecap="round" />
        </>
      );

    case "mashq":
      return (
        <>
          <rect width="480" height="220" fill="var(--color-deep)" />
          {/* Subtle grid */}
          <path
            d="M0 55 H480 M0 110 H480 M0 165 H480 M96 0 V220 M192 0 V220 M288 0 V220 M384 0 V220"
            stroke="var(--color-line)"
            strokeOpacity="0.45"
            strokeWidth="1"
          />
          {/* Peaks */}
          <path d="M0 190 L110 118 L215 162 L338 72 L438 146 L480 124 V220 H0 Z" fill="var(--color-card)" />
          <path d="M180 220 L338 96 L480 198 V220 Z" fill="var(--color-header)" />
          {/* Flag on peak */}
          <path d="M338 30 V96" stroke="var(--color-ink)" strokeWidth="2.6" strokeLinecap="round" />
          <path d="M338 32 L392 47 L338 64 Z" fill="var(--color-accent)" />
          {/* Signal arcs from yurt to flag */}
          <path
            d="M116 144 C172 110 242 94 328 74"
            fill="none"
            stroke="var(--color-info)"
            strokeWidth="2.4"
            strokeDasharray="6 5"
          />
          <circle cx="192" cy="110" r="6" fill="var(--color-deep)" stroke="var(--color-warn)" strokeWidth="2.2" />
          <circle cx="268" cy="88" r="6" fill="var(--color-deep)" stroke="var(--color-accent)" strokeWidth="2.2" />
          <YurtMark x={56} y={132} scale={1.15} />
        </>
      );

    case "learn":
      return (
        <>
          <rect width="480" height="220" fill="var(--color-deep)" />
          <path d="M0 176 L112 104 L218 154 L344 82 L480 156 V220 H0 Z" fill="var(--color-card)" />
          <path d="M0 196 L160 136 L296 174 L424 120 L480 154 V220 H0 Z" fill="var(--color-header)" />
          {/* Stepped roadmap */}
          <path
            d="M44 166 H148 V126 H276 V84 H412"
            fill="none"
            stroke="var(--color-accent)"
            strokeWidth="2.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="44" cy="166" r="7" fill="var(--color-accent)" />
          <circle cx="148" cy="126" r="7" fill="var(--color-accent)" />
          <circle cx="276" cy="84" r="8" fill="var(--color-deep)" stroke="var(--color-accent)" strokeWidth="2.8" />
          <circle cx="412" cy="84" r="7" fill="var(--color-deep)" stroke="var(--color-info)" strokeWidth="2.4" />
          <YurtMark x={344} y={118} scale={1.08} />
        </>
      );

    case "hero":
      return (
        <>
          <rect width="480" height="220" fill="var(--color-deep)" />
          <path
            d="M0 44 H480 M0 88 H480 M0 132 H480 M0 176 H480 M80 0 V220 M160 0 V220 M240 0 V220 M320 0 V220 M400 0 V220"
            stroke="var(--color-line)"
            strokeOpacity="0.4"
            strokeWidth="1"
          />
          <path d="M0 188 L108 106 L202 156 L326 68 L428 134 L480 108 V220 H0 Z" fill="var(--color-card)" />
          <path d="M0 202 L144 140 L264 178 L374 118 L480 176 V220 H0 Z" fill="var(--color-header)" />
          <path
            d="M40 156 L160 112 L288 132 L420 62"
            fill="none"
            stroke="var(--color-info)"
            strokeWidth="2.2"
          />
          <path
            d="M84 182 L214 148 L338 92 L446 112"
            fill="none"
            stroke="var(--color-accent)"
            strokeWidth="2"
            strokeDasharray="5 5"
          />
          <circle cx="160" cy="112" r="5" fill="var(--color-info)" />
          <circle cx="338" cy="92" r="6" fill="var(--color-accent)" />
          <circle cx="420" cy="62" r="5" fill="var(--color-warn)" />
          <YurtMark x={36} y={136} scale={1.05} />
        </>
      );

    case "greeting":
      return (
        <>
          <rect width="480" height="140" fill="var(--color-deep)" />
          <path d="M0 118 L86 58 L174 96 L282 38 L390 88 L480 54 V140 H0 Z" fill="var(--color-card)" />
          <path d="M24 98 L142 68 L266 84 L388 42 L456 64" fill="none" stroke="var(--color-accent)" strokeWidth="2.2" strokeDasharray="4 4" />
          <circle cx="142" cy="68" r="5" fill="var(--color-accent)" />
          <circle cx="266" cy="84" r="5" fill="var(--color-info)" />
          <circle cx="388" cy="42" r="5" fill="var(--color-accent)" />
          <YurtMark x={340} y={64} scale={0.95} />
        </>
      );

    case "auth":
      return (
        <>
          <rect width="480" height="220" fill="var(--color-deep)" />
          <circle cx="240" cy="110" r="90" stroke="var(--color-line)" strokeWidth="1.5" />
          <circle cx="240" cy="110" r="62" stroke="var(--color-line-strong)" strokeWidth="1.5" strokeDasharray="4 4" />
          <path d="M0 186 L96 128 L192 164 L296 110 L398 158 L480 124 V220 H0 Z" fill="var(--color-card)" />
          <path d="M56 110 H160 M320 110 H424" stroke="var(--color-info)" strokeWidth="2" strokeDasharray="4 4" />
          <circle cx="122" cy="110" r="5" fill="var(--color-info)" />
          <circle cx="358" cy="110" r="5" fill="var(--color-accent)" />
          <YurtMark x={190} y={76} scale={1.25} />
        </>
      );

    case "step-learn":
      return (
        <>
          <rect width="480" height="220" fill="var(--color-deep)" />
          <path d="M0 184 L120 116 L248 164 L368 102 L480 156 V220 H0 Z" fill="var(--color-card)" />
          {/* Three lesson cards connected by a progress path */}
          <rect x="64" y="60" width="96" height="68" rx="8" fill="var(--color-header)" stroke="var(--color-accent)" strokeWidth="2.2" />
          <path d="M82 84 H134 M82 98 H122 M82 110 H142" stroke="var(--color-ink-muted)" strokeWidth="2.4" strokeLinecap="round" />
          <rect x="192" y="44" width="96" height="68" rx="8" fill="var(--color-header)" stroke="var(--color-info)" strokeWidth="2.2" />
          <path d="M210 68 H262 M210 82 H250 M210 94 H270" stroke="var(--color-ink-muted)" strokeWidth="2.4" strokeLinecap="round" />
          <rect x="320" y="60" width="96" height="68" rx="8" fill="var(--color-header)" stroke="var(--color-line-strong)" strokeWidth="2.2" />
          <path d="M352 94 L364 106 L388 82" fill="none" stroke="var(--color-accent)" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M160 94 H192 M288 78 H320" stroke="var(--color-accent)" strokeWidth="2.4" strokeDasharray="4 4" />
        </>
      );

    case "step-practice":
      return (
        <>
          <rect width="480" height="220" fill="var(--color-deep)" />
          <path d="M0 188 L138 122 L272 166 L392 98 L480 150 V220 H0 Z" fill="var(--color-card)" />
          {/* Browser terminal window */}
          <rect x="84" y="42" width="312" height="132" rx="8" fill="var(--color-terminal)" stroke="var(--color-line-strong)" strokeWidth="2.2" />
          <rect x="84" y="42" width="312" height="26" rx="8" fill="var(--color-header)" />
          <circle cx="104" cy="55" r="4" fill="var(--color-accent)" />
          <circle cx="118" cy="55" r="4" fill="var(--color-line-strong)" />
          <circle cx="132" cy="55" r="4" fill="var(--color-line-strong)" />
          <path d="M108 92 L120 100 L108 108" fill="none" stroke="var(--color-accent)" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M132 100 H252" stroke="var(--color-ink)" strokeWidth="3" strokeLinecap="round" />
          <path d="M108 128 H212" stroke="var(--color-info)" strokeWidth="2.6" strokeLinecap="round" />
          <rect x="276" y="116" width="96" height="26" rx="5" fill="var(--color-accent)" />
          <path d="M294 129 H354" stroke="var(--color-on-accent)" strokeWidth="3" strokeLinecap="round" />
        </>
      );

    case "step-compete":
      return (
        <>
          <rect width="480" height="220" fill="var(--color-deep)" />
          <path d="M0 186 L124 126 L240 162 L356 108 L480 154 V220 H0 Z" fill="var(--color-card)" />
          {/* Geometric podium bars */}
          <rect x="116" y="102" width="70" height="84" rx="6" fill="var(--color-header)" stroke="var(--color-line-strong)" strokeWidth="2" />
          <rect x="205" y="64" width="70" height="122" rx="6" fill="var(--color-header)" stroke="var(--color-accent)" strokeWidth="2.6" />
          <rect x="294" y="120" width="70" height="66" rx="6" fill="var(--color-header)" stroke="var(--color-info)" strokeWidth="2" />
          {/* Crown diamond on #1 */}
          <path d="M240 30 L254 44 L240 58 L226 44 Z" fill="var(--color-accent)" />
          <circle cx="151" cy="86" r="7" fill="var(--color-info)" />
          <circle cx="329" cy="104" r="7" fill="var(--color-warn)" />
        </>
      );

    case "qopqon":
      return (
        <>
          <rect width="480" height="220" fill="var(--color-deep)" />
          <circle cx="356" cy="110" r="76" stroke="var(--color-bad)" strokeOpacity="0.35" strokeWidth="2" />
          <circle cx="356" cy="110" r="46" stroke="var(--color-bad)" strokeOpacity="0.6" strokeWidth="2" strokeDasharray="4 4" />
          <path d="M0 184 L126 116 L248 164 L366 116 L480 164 V220 H0 Z" fill="var(--color-card)" />
          {/* Envelope / message with alert */}
          <rect x="74" y="64" width="184" height="106" rx="8" fill="var(--color-header)" stroke="var(--color-line-strong)" strokeWidth="2.2" />
          <path d="M76 72 L166 124 L256 72" fill="none" stroke="var(--color-bad)" strokeWidth="2.4" />
          <circle cx="356" cy="110" r="18" fill="var(--color-header)" stroke="var(--color-bad)" strokeWidth="2.6" />
          <path d="M356 101 V112" stroke="var(--color-bad)" strokeWidth="3" strokeLinecap="round" />
          <circle cx="356" cy="119" r="2.2" fill="var(--color-bad)" />
        </>
      );
  }
}

export interface BannerArtProps {
  variant: BannerArtVariant;
  className?: string;
}

/**
 * Wide flat geometric SVG banner illustration in CyberYurt's character-free style.
 * Uses only design tokens and is purely decorative (aria-hidden).
 */
export function BannerArt({ variant, className = "h-full w-full" }: BannerArtProps) {
  const viewBox = variant === "greeting" ? "0 0 480 140" : "0 0 480 220";
  return (
    <svg
      viewBox={viewBox}
      preserveAspectRatio={variant === "greeting" ? "xMaxYMid slice" : "xMidYMid slice"}
      fill="none"
      aria-hidden="true"
      className={className}
    >
      {renderBannerScene(variant)}
    </svg>
  );
}

/**
 * Compact geometric card header artwork for vertical challenge cards,
 * pairing a subtle network grid backdrop with the category's round badge icon.
 */
export function CategoryCardArt({
  category,
  solved = false,
}: {
  category: string;
  solved?: boolean;
}) {
  return (
    <div
      aria-hidden="true"
      className="relative flex h-28 w-full items-center justify-center overflow-hidden border-b border-line bg-deep"
    >
      <svg
        viewBox="0 0 320 112"
        preserveAspectRatio="xMidYMid slice"
        fill="none"
        className="absolute inset-0 h-full w-full"
      >
        <path
          d="M0 36 H320 M0 76 H320 M80 0 V112 M160 0 V112 M240 0 V112"
          stroke="var(--color-line)"
          strokeOpacity="0.45"
          strokeWidth="1"
        />
        <path
          d="M0 98 L68 58 L138 84 L218 44 L320 92 V112 H0 Z"
          fill="var(--color-card)"
        />
        <path
          d="M28 76 L96 42 L224 68 L292 34"
          stroke={solved ? "var(--color-accent)" : "var(--color-line-strong)"}
          strokeWidth="1.6"
          strokeDasharray="4 4"
        />
      </svg>
      <div className="relative z-10">
        <CategoryBadge
          category={category}
          progress={solved ? 100 : undefined}
          size={58}
        />
      </div>
    </div>
  );
}
