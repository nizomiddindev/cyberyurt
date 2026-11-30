import type { ReactNode } from "react";
import { CategoryBadge } from "./BadgeArt";

export type BannerArtVariant =
  | "hero"
  | "0-daraja"
  | "kiberxavfsizlik-asoslari"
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
          <path d="M0 175 L85 95 L165 148 L260 66 L365 138 L440 88 L480 124 V220 H0 Z" fill="var(--color-card)" />
          <path d="M0 192 L120 128 L225 170 L330 112 L480 168 V220 H0 Z" fill="var(--color-header)" />
          {/* Network guide path climbing across the ridge */}
          <path
            d="M42 174 L118 142 L198 156 L278 106 L378 122 L438 78"
            fill="none"
            stroke="var(--color-accent)"
            strokeWidth="2.4"
            strokeDasharray="5 5"
          />
          {[
            [42, 174],
            [118, 142],
            [198, 156],
            [278, 106],
            [378, 122],
            [438, 78],
          ].map(([cx, cy], idx) => (
            <g key={idx}>
              <circle cx={cx} cy={cy} r="7" fill="var(--color-deep)" stroke="var(--color-accent)" strokeWidth="2.2" />
              <circle cx={cx} cy={cy} r="2.6" fill={idx < 3 ? "var(--color-accent)" : "var(--color-info)"} />
            </g>
          ))}
          {/* Stylized CyberYurt base camp */}
          <YurtMark x={156} y={118} scale={1.15} />
          {/* Horizon grid ticks */}
          <path d="M24 202 H456" stroke="var(--color-line-strong)" strokeWidth="1.4" />
        </>
      );

    case "kiberxavfsizlik-asoslari":
      return (
        <>
          <rect width="480" height="220" fill="var(--color-deep)" />
          {/* Geometric radar / telemetry rings */}
          <circle cx="348" cy="110" r="88" stroke="var(--color-line)" strokeWidth="1.5" />
          <circle cx="348" cy="110" r="56" stroke="var(--color-line-strong)" strokeWidth="1.5" strokeDasharray="4 5" />
          {/* Mountain skyline */}
          <path d="M0 184 L96 116 L186 156 L284 96 L388 152 L480 118 V220 H0 Z" fill="var(--color-card)" />
          {/* Shield center */}
          <path
            d="M348 44 L402 66 V112 C402 146 378 172 348 186 C318 172 294 146 294 112 V66 Z"
            fill="var(--color-header)"
            stroke="var(--color-info)"
            strokeWidth="2.6"
          />
          <path
            d="M348 64 L384 79 V110 C384 134 368 152 348 163 C328 152 312 134 312 110 V79 Z"
            fill="var(--color-deep)"
            stroke="var(--color-accent)"
            strokeWidth="2"
          />
          <path
            d="M332 112 L343 123 L366 98"
            fill="none"
            stroke="var(--color-accent)"
            strokeWidth="3.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Left network links connecting yurt to shield */}
          <path d="M98 148 H210 L256 112 H294" fill="none" stroke="var(--color-info)" strokeWidth="2.2" />
          <path d="M126 112 H198 L234 86 H294" fill="none" stroke="var(--color-line-strong)" strokeWidth="1.8" />
          <circle cx="210" cy="148" r="5" fill="var(--color-accent)" />
          <circle cx="256" cy="112" r="5" fill="var(--color-info)" />
          <circle cx="198" cy="112" r="4.5" fill="var(--color-warn)" />
          <YurtMark x={48} y={122} scale={1.1} accent="var(--color-info)" />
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
      preserveAspectRatio="xMidYMid slice"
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
