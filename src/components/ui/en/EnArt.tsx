/**
 * Code-drawn flat v3-token SVG artwork for /en.
 * Character-free, deterministic, uses CSS custom properties from theme.css only.
 */

export function EnHeroArt({ ariaLabel }: { ariaLabel: string }) {
  return (
    <div className="overflow-hidden rounded-lg border border-line-strong bg-deep shadow-card">
      <svg
        viewBox="0 0 540 340"
        fill="none"
        role="img"
        aria-label={ariaLabel}
        className="block h-auto w-full"
      >
        <rect width="540" height="340" fill="var(--color-deep)" />

        {/* Coordinate grid */}
        <path
          d="M0 68 H540 M0 136 H540 M0 204 H540 M0 272 H540 M90 0 V340 M180 0 V340 M270 0 V340 M360 0 V340 M450 0 V340"
          stroke="var(--color-line)"
          strokeOpacity="0.4"
          strokeWidth="1"
        />

        {/* Mountain ridge backdrop */}
        <path
          d="M0 288 L88 214 L176 254 L272 174 L374 236 L458 190 L540 226 V340 H0 Z"
          fill="var(--color-card)"
        />
        <path
          d="M0 308 L128 248 L244 282 L352 224 L466 274 L540 250 V340 H0 Z"
          fill="var(--color-header)"
        />

        {/* Radar rings behind yurt shield */}
        <circle cx="394" cy="126" r="88" stroke="var(--color-line-strong)" strokeWidth="1.2" />
        <circle
          cx="394"
          cy="126"
          r="58"
          stroke="var(--color-info)"
          strokeOpacity="0.6"
          strokeWidth="1.4"
          strokeDasharray="5 5"
        />
        <circle
          cx="394"
          cy="126"
          r="30"
          stroke="var(--color-accent)"
          strokeOpacity="0.55"
          strokeWidth="1.4"
        />

        {/* Telemetry links */}
        <path
          d="M276 126 H344 M394 214 V252 H324"
          stroke="var(--color-info)"
          strokeWidth="1.8"
          strokeDasharray="4 4"
        />
        <circle cx="312" cy="126" r="4.5" fill="var(--color-accent)" />
        <circle cx="394" cy="234" r="4.5" fill="var(--color-warn)" />

        {/* Shielded CyberYurt emblem */}
        <path
          d="M394 76 L438 94 V134 C438 162 418 184 394 196 C370 184 350 162 350 134 V94 Z"
          fill="var(--color-header)"
          stroke="var(--color-accent)"
          strokeWidth="2.4"
        />
        <path
          d="M368 152 L374 128 C377 118 384 112 394 112 C404 112 411 118 414 128 L420 152 Z"
          fill="var(--color-deep)"
          stroke="var(--color-accent)"
          strokeWidth="2"
        />
        <path
          d="M374 130 H414 M384 115 L380 152 M404 115 L408 152"
          stroke="var(--color-line-strong)"
          strokeWidth="1.4"
        />
        <path
          d="M388 152 V139 C388 137 390 135 392 135 H396 C398 135 400 137 400 139 V152"
          fill="var(--color-terminal)"
          stroke="var(--color-ink)"
          strokeWidth="1.6"
        />
        <ellipse
          cx="394"
          cy="112"
          rx="7"
          ry="2.4"
          fill="var(--color-deep)"
          stroke="var(--color-accent)"
          strokeWidth="1.8"
        />

        {/* Browser terminal window card */}
        <g transform="translate(24 34)">
          <rect
            width="256"
            height="174"
            rx="8"
            fill="var(--color-terminal)"
            stroke="var(--color-line-strong)"
            strokeWidth="1.5"
          />
          <rect
            width="256"
            height="28"
            rx="8"
            fill="var(--color-header)"
          />
          <rect y="20" width="256" height="8" fill="var(--color-header)" />
          <line x1="0" y1="28" x2="256" y2="28" stroke="var(--color-line)" strokeWidth="1" />
          <circle cx="16" cy="14" r="3.5" fill="var(--color-bad)" />
          <circle cx="29" cy="14" r="3.5" fill="var(--color-warn)" />
          <circle cx="42" cy="14" r="3.5" fill="var(--color-ok)" />
          <text
            x="58"
            y="18"
            fill="var(--color-ink-muted)"
            fontSize="10"
            fontFamily="var(--font-jetbrains-mono), monospace"
          >
            mehmon@yurt:~/mashq
          </text>

          <text
            x="14"
            y="52"
            fill="var(--color-accent)"
            fontSize="11"
            fontFamily="var(--font-jetbrains-mono), monospace"
          >
            $ ls -la
          </text>
          <text
            x="14"
            y="72"
            fill="var(--color-ink-muted)"
            fontSize="10.5"
            fontFamily="var(--font-jetbrains-mono), monospace"
          >
            xabar.txt  auth.log
          </text>
          <text
            x="14"
            y="98"
            fill="var(--color-accent)"
            fontSize="11"
            fontFamily="var(--font-jetbrains-mono), monospace"
          >
            $ cat xabar.txt | base64 -d
          </text>
          <rect
            x="12"
            y="108"
            width="162"
            height="22"
            rx="4"
            fill="var(--color-accent-soft)"
            stroke="var(--color-accent)"
            strokeOpacity="0.5"
          />
          <text
            x="20"
            y="123"
            fill="var(--color-ink)"
            fontSize="10.5"
            fontFamily="var(--font-jetbrains-mono), monospace"
          >
            KIBER&#123;...&#125;
          </text>
          <text
            x="14"
            y="154"
            fill="var(--color-ink-subtle)"
            fontSize="10"
            fontFamily="var(--font-jetbrains-mono), monospace"
          >
            OPFS local storage · browser only
          </text>
        </g>

        {/* Mini SOC alert telemetry bar */}
        <g transform="translate(24 230)">
          <rect
            width="302"
            height="82"
            rx="8"
            fill="var(--color-card)"
            stroke="var(--color-line-strong)"
            strokeWidth="1.4"
          />
          <rect x="0" y="0" width="5" height="82" rx="2" fill="var(--color-bad)" />
          <rect
            x="18"
            y="14"
            width="58"
            height="18"
            rx="4"
            fill="var(--color-bad-soft)"
            stroke="var(--color-bad)"
            strokeOpacity="0.6"
          />
          <text
            x="47"
            y="26"
            textAnchor="middle"
            fill="var(--color-bad)"
            fontSize="9.5"
            fontWeight="700"
            fontFamily="var(--font-jetbrains-mono), monospace"
          >
            SOC-02
          </text>
          <text
            x="86"
            y="27"
            fill="var(--color-ink)"
            fontSize="11"
            fontWeight="700"
            fontFamily="var(--font-ubuntu), sans-serif"
          >
            47 failed logins, 1 success
          </text>
          <text
            x="18"
            y="49"
            fill="var(--color-ink-muted)"
            fontSize="10"
            fontFamily="var(--font-jetbrains-mono), monospace"
          >
            src=198.51.100.44  mfa=disabled
          </text>
          <text
            x="18"
            y="68"
            fill="var(--color-accent)"
            fontSize="10"
            fontFamily="var(--font-jetbrains-mono), monospace"
          >
            verdict: Real attack · clue lines #4, #5
          </text>
        </g>

        {/* Small host badge bottom-right */}
        <g transform="translate(346 250)">
          <rect
            width="170"
            height="62"
            rx="8"
            fill="var(--color-deep)"
            stroke="var(--color-line-strong)"
            strokeWidth="1.2"
          />
          <circle cx="20" cy="22" r="4" fill="var(--color-ok)" />
          <text
            x="32"
            y="25"
            fill="var(--color-ink)"
            fontSize="10.5"
            fontWeight="700"
            fontFamily="var(--font-ubuntu), sans-serif"
          >
            Supabase RLS
          </text>
          <text
            x="16"
            y="46"
            fill="var(--color-ink-subtle)"
            fontSize="9.5"
            fontFamily="var(--font-jetbrains-mono), monospace"
          >
            SHA-256 · advisory lock
          </text>
        </g>
      </svg>
    </div>
  );
}

export interface ArchitectureDiagramLabels {
  browserTitle: string;
  browserLines: readonly string[];
  serverTitle: string;
  serverLines: readonly string[];
  dbTitle: string;
  dbLines: readonly string[];
  contentTitle: string;
  contentLines: readonly string[];
}

function DiagramBox({
  x,
  y,
  w,
  h,
  accent,
  title,
  lines,
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  accent: string;
  title: string;
  lines: readonly string[];
}) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect
        width={w}
        height={h}
        rx="8"
        fill="var(--color-card)"
        stroke="var(--color-line-strong)"
        strokeWidth="1.5"
      />
      <rect width={w} height="4" rx="2" fill={accent} />
      <text
        x="16"
        y="30"
        fill="var(--color-ink)"
        fontSize="14"
        fontWeight="700"
        fontFamily="var(--font-ubuntu), sans-serif"
      >
        {title}
      </text>
      {lines.map((line, idx) => (
        <text
          key={line}
          x="16"
          y={54 + idx * 20}
          fill="var(--color-ink-muted)"
          fontSize="12"
          fontFamily="var(--font-jetbrains-mono), monospace"
        >
          {line}
        </text>
      ))}
    </g>
  );
}

/** Code-drawn architecture diagram with desktop landscape SVG and phone vertical SVG. */
export function EnArchitectureDiagram({
  ariaLabel,
  labels,
}: {
  ariaLabel: string;
  labels: ArchitectureDiagramLabels;
}) {
  return (
    <div className="overflow-hidden rounded-lg border border-line bg-deep p-3 sm:p-4 shadow-card">
      {/* Desktop / tablet diagram */}
      <svg
        viewBox="0 0 860 294"
        fill="none"
        role="img"
        aria-label={ariaLabel}
        className="hidden h-auto w-full sm:block"
      >
        <rect width="860" height="294" rx="6" fill="var(--color-terminal)" />
        <path
          d="M0 73 H860 M0 147 H860 M0 220 H860 M143 0 V294 M286 0 V294 M430 0 V294 M573 0 V294 M716 0 V294"
          stroke="var(--color-line)"
          strokeOpacity="0.24"
          strokeWidth="1"
        />

        {/* Connectors */}
        <line
          x1="258"
          y1="78"
          x2="310"
          y2="78"
          stroke="var(--color-accent)"
          strokeWidth="2"
        />
        <polygon points="310,78 300,72 300,84" fill="var(--color-accent)" />
        <polygon points="258,78 268,72 268,84" fill="var(--color-accent)" />

        <line
          x1="548"
          y1="78"
          x2="600"
          y2="78"
          stroke="var(--color-info)"
          strokeWidth="2"
        />
        <polygon points="600,78 590,72 590,84" fill="var(--color-info)" />
        <polygon points="548,78 558,72 558,84" fill="var(--color-info)" />

        <line
          x1="430"
          y1="168"
          x2="430"
          y2="136"
          stroke="var(--color-warn)"
          strokeWidth="2"
          strokeDasharray="4 4"
        />
        <polygon points="430,132 424,142 436,142" fill="var(--color-warn)" />

        <DiagramBox
          x={22}
          y={22}
          w={234}
          h={110}
          accent="var(--color-accent)"
          title={labels.browserTitle}
          lines={labels.browserLines}
        />
        <DiagramBox
          x={312}
          y={22}
          w={236}
          h={110}
          accent="var(--color-info)"
          title={labels.serverTitle}
          lines={labels.serverLines}
        />
        <DiagramBox
          x={602}
          y={22}
          w={236}
          h={110}
          accent="var(--color-ok)"
          title={labels.dbTitle}
          lines={labels.dbLines}
        />
        <DiagramBox
          x={280}
          y={168}
          w={300}
          h={108}
          accent="var(--color-warn)"
          title={labels.contentTitle}
          lines={labels.contentLines}
        />
      </svg>

      {/* Mobile vertical diagram (legible at 390px) */}
      <svg
        viewBox="0 0 340 520"
        fill="none"
        role="img"
        aria-label={ariaLabel}
        className="block h-auto w-full sm:hidden"
      >
        <rect width="340" height="520" rx="6" fill="var(--color-terminal)" />

        <line x1="170" y1="118" x2="170" y2="140" stroke="var(--color-accent)" strokeWidth="2" />
        <polygon points="170,142 164,133 176,133" fill="var(--color-accent)" />

        <line x1="170" y1="248" x2="170" y2="270" stroke="var(--color-info)" strokeWidth="2" />
        <polygon points="170,272 164,263 176,263" fill="var(--color-info)" />

        <line
          x1="170"
          y1="400"
          x2="170"
          y2="380"
          stroke="var(--color-warn)"
          strokeWidth="2"
          strokeDasharray="4 4"
        />
        <polygon points="170,378 164,387 176,387" fill="var(--color-warn)" />

        <DiagramBox
          x={14}
          y={12}
          w={312}
          h={106}
          accent="var(--color-accent)"
          title={labels.browserTitle}
          lines={labels.browserLines}
        />
        <DiagramBox
          x={14}
          y={142}
          w={312}
          h={106}
          accent="var(--color-info)"
          title={labels.serverTitle}
          lines={labels.serverLines}
        />
        <DiagramBox
          x={14}
          y={272}
          w={312}
          h={106}
          accent="var(--color-ok)"
          title={labels.dbTitle}
          lines={labels.dbLines}
        />
        <DiagramBox
          x={14}
          y={400}
          w={312}
          h={106}
          accent="var(--color-warn)"
          title={labels.contentTitle}
          lines={labels.contentLines}
        />
      </svg>
    </div>
  );
}
