import type { AlertSeverity, NetworkMap, NetworkNodeKind, TergovDifficulty } from "@/lib/tergov/types";

/** Code-drawn SOC telemetry & mountain/yurt radar banner for /tergov and home spotlight cards. */
export function TergovBannerArt({ className = "h-full w-full" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 480 220"
      fill="none"
      aria-hidden="true"
      preserveAspectRatio="xMidYMid slice"
      className={className}
    >
      <rect width="480" height="220" fill="var(--color-deep)" />

      {/* Subtle operations coordinate grid */}
      <path
        d="M0 44 H480 M0 88 H480 M0 132 H480 M0 176 H480 M60 0 V220 M120 0 V220 M180 0 V220 M240 0 V220 M300 0 V220 M360 0 V220 M420 0 V220"
        stroke="var(--color-line)"
        strokeOpacity="0.45"
        strokeWidth="1"
      />

      {/* Mountain ridge silhouette */}
      <path
        d="M0 194 L72 132 L148 168 L240 94 L334 156 L418 112 L480 148 V220 H0 Z"
        fill="var(--color-card)"
      />
      <path
        d="M0 208 L112 154 L208 188 L312 136 L412 184 L480 164 V220 H0 Z"
        fill="var(--color-header)"
      />

      {/* Centered SOC radar rings */}
      <circle cx="240" cy="108" r="82" stroke="var(--color-line-strong)" strokeWidth="1.4" />
      <circle
        cx="240"
        cy="108"
        r="54"
        stroke="var(--color-info)"
        strokeOpacity="0.65"
        strokeWidth="1.4"
        strokeDasharray="5 5"
      />
      <circle cx="240" cy="108" r="26" stroke="var(--color-accent)" strokeOpacity="0.7" strokeWidth="1.5" />

      {/* Radar sweep sector */}
      <path
        d="M240 108 L296 52 A82 82 0 0 1 322 108 Z"
        fill="var(--color-accent)"
        fillOpacity="0.14"
      />
      <line x1="240" y1="108" x2="296" y2="52" stroke="var(--color-accent)" strokeWidth="2" />

      {/* Network links connecting perimeter nodes */}
      <path
        d="M84 86 L154 64 L240 108 L336 74 L404 96 M112 152 L240 108 L368 148"
        stroke="var(--color-info)"
        strokeOpacity="0.7"
        strokeWidth="1.8"
        strokeDasharray="4 4"
      />

      {/* Telemetry nodes */}
      <g>
        <circle cx="84" cy="86" r="8" fill="var(--color-deep)" stroke="var(--color-info)" strokeWidth="2" />
        <circle cx="84" cy="86" r="3" fill="var(--color-info)" />
      </g>
      <g>
        <circle cx="154" cy="64" r="7" fill="var(--color-deep)" stroke="var(--color-accent)" strokeWidth="2" />
        <circle cx="154" cy="64" r="2.6" fill="var(--color-accent)" />
      </g>
      <g>
        <circle cx="336" cy="74" r="9" fill="var(--color-deep)" stroke="var(--color-bad)" strokeWidth="2.2" />
        <circle cx="336" cy="74" r="3.2" fill="var(--color-bad)" />
      </g>
      <g>
        <circle cx="404" cy="96" r="7" fill="var(--color-deep)" stroke="var(--color-warn)" strokeWidth="2" />
        <circle cx="404" cy="96" r="2.6" fill="var(--color-warn)" />
      </g>
      <g>
        <circle cx="112" cy="152" r="7" fill="var(--color-deep)" stroke="var(--color-accent)" strokeWidth="2" />
        <circle cx="112" cy="152" r="2.6" fill="var(--color-accent)" />
      </g>
      <g>
        <circle cx="368" cy="148" r="7" fill="var(--color-deep)" stroke="var(--color-info)" strokeWidth="2" />
        <circle cx="368" cy="148" r="2.6" fill="var(--color-info)" />
      </g>

      {/* Center CyberYurt shield hub */}
      <path
        d="M240 74 L268 86 V112 C268 130 256 144 240 152 C224 144 212 130 212 112 V86 Z"
        fill="var(--color-header)"
        stroke="var(--color-accent)"
        strokeWidth="2.2"
      />
      {/* Mini yurt dome inside shield */}
      <path
        d="M224 124 L228 108 C230 102 234 98 240 98 C246 98 250 102 252 108 L256 124 Z"
        fill="var(--color-deep)"
        stroke="var(--color-accent)"
        strokeWidth="1.8"
      />
      <path d="M236 124 V114 H244 V124" stroke="var(--color-ink)" strokeWidth="1.5" />

      {/* Bottom telemetry baseline */}
      <path d="M36 198 H444" stroke="var(--color-line-strong)" strokeWidth="1.2" />
    </svg>
  );
}

/** Compact card header artwork for SOC shift cards based on difficulty. */
export function TergovShiftArt({ difficulty }: { difficulty: TergovDifficulty }) {
  const accent =
    difficulty === "easy"
      ? "var(--color-ok)"
      : difficulty === "medium"
        ? "var(--color-warn)"
        : "var(--color-bad)";

  return (
    <svg
      viewBox="0 0 360 96"
      fill="none"
      aria-hidden="true"
      preserveAspectRatio="xMidYMid slice"
      className="h-24 w-full border-b border-line bg-deep"
    >
      <rect width="360" height="96" fill="var(--color-deep)" />
      <path
        d="M0 32 H360 M0 64 H360 M60 0 V96 M120 0 V96 M180 0 V96 M240 0 V96 M300 0 V96"
        stroke="var(--color-line)"
        strokeOpacity="0.45"
        strokeWidth="1"
      />
      {/* Signal waveform */}
      <path
        d="M16 62 H76 L92 34 L106 72 L122 46 L138 62 H204 L218 22 L234 76 L248 48 L262 62 H344"
        stroke={accent}
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="92" cy="34" r="4" fill={accent} />
      <circle cx="218" cy="22" r="5" fill="var(--color-deep)" stroke={accent} strokeWidth="2.2" />
      <circle cx="218" cy="22" r="2" fill={accent} />
      <rect x="284" y="16" width="58" height="18" rx="4" fill="var(--color-header)" stroke="var(--color-line-strong)" />
      <circle cx="295" cy="25" r="3" fill={accent} />
      <line x1="304" y1="25" x2="332" y2="25" stroke="var(--color-ink-subtle)" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

function NodeGlyph({
  kind,
  color,
}: {
  kind: NetworkNodeKind;
  color: string;
}) {
  switch (kind) {
    case "firewall":
      return (
        <path
          d="M0 -8 L7 -5 V1 C7 5 4 8 0 10 C-4 8 -7 5 -7 1 V-5 Z"
          fill="var(--color-deep)"
          stroke={color}
          strokeWidth="1.8"
        />
      );
    case "database":
      return (
        <g stroke={color} strokeWidth="1.6" fill="var(--color-deep)">
          <ellipse cx="0" cy="-6" rx="7" ry="3" />
          <path d="M-7 -6 V6 C-7 7.8 -3.9 9 0 9 C3.9 9 7 7.8 7 6 V-6" />
          <path d="M-7 0 C-7 1.8 -3.9 3 0 3 C3.9 3 7 1.8 7 0" fill="none" />
        </g>
      );
    case "mail":
      return (
        <g stroke={color} strokeWidth="1.6" fill="var(--color-deep)">
          <rect x="-8" y="-6" width="16" height="12" rx="2" />
          <path d="M-8 -4 L0 2 L8 -4" fill="none" />
        </g>
      );
    case "dns":
      return (
        <g stroke={color} strokeWidth="1.6" fill="var(--color-deep)">
          <circle cx="0" cy="0" r="8" />
          <ellipse cx="0" cy="0" rx="3.5" ry="8" fill="none" />
          <line x1="-8" y1="0" x2="8" y2="0" />
        </g>
      );
    case "terminal":
      return (
        <g stroke={color} strokeWidth="1.6" fill="var(--color-deep)">
          <rect x="-8" y="-6" width="16" height="12" rx="2" />
          <path d="M-4 -2 L-1 0.5 L-4 3 M1 3 H5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      );
    case "workstation":
      return (
        <g stroke={color} strokeWidth="1.6" fill="var(--color-deep)">
          <rect x="-8" y="-7" width="16" height="11" rx="2" />
          <path d="M-3 7 H3 M0 4 V7" strokeLinecap="round" />
        </g>
      );
    case "server":
    default:
      return (
        <g stroke={color} strokeWidth="1.6" fill="var(--color-deep)">
          <rect x="-8" y="-7" width="16" height="6" rx="1.5" />
          <rect x="-8" y="1" width="16" height="6" rx="1.5" />
          <circle cx="-4" cy="-4" r="1" fill={color} stroke="none" />
          <circle cx="-4" cy="4" r="1" fill={color} stroke="none" />
        </g>
      );
  }
}

function severityStroke(severity?: AlertSeverity): string {
  switch (severity) {
    case "kritik":
    case "yuqori":
      return "var(--color-bad)";
    case "orta":
      return "var(--color-warn)";
    case "past":
      return "var(--color-info)";
    default:
      return "var(--color-accent)";
  }
}

/**
 * Interactive-look SVG topology map of the organisation.
 * Pulses and highlights the affected host when an alert is active (calm under prefers-reduced-motion).
 */
export function OrgNetworkMap({
  network,
  activeNodeId,
  activeSeverity,
  handledNodeIds = [],
  affectedLabel,
}: {
  network: NetworkMap;
  activeNodeId?: string | null;
  activeSeverity?: AlertSeverity;
  handledNodeIds?: string[];
  affectedLabel?: string;
}) {
  const nodeById = new Map(network.nodes.map((n) => [n.id, n]));
  const handledSet = new Set(handledNodeIds);
  const pulseColor = severityStroke(activeSeverity);
  const activeNode = activeNodeId ? nodeById.get(activeNodeId) : undefined;

  return (
    <div className="relative overflow-hidden rounded-[6px] border border-line bg-terminal">
      <svg
        viewBox="0 0 480 200"
        fill="none"
        role="img"
        aria-label={
          activeNode && affectedLabel
            ? `${affectedLabel}: ${activeNode.label} (${activeNode.ip})`
            : "Tashkilot tarmoq xaritasi"
        }
        className="block h-auto w-full"
      >
        <rect width="480" height="200" fill="var(--color-terminal)" />
        {/* Faint coordinate grid */}
        <path
          d="M0 50 H480 M0 100 H480 M0 150 H480 M80 0 V200 M160 0 V200 M240 0 V200 M320 0 V200 M400 0 V200"
          stroke="var(--color-line)"
          strokeOpacity="0.28"
          strokeWidth="1"
        />

        {/* Topology links */}
        {network.links.map((link) => {
          const from = nodeById.get(link.from);
          const to = nodeById.get(link.to);
          if (!from || !to) return null;
          const touchesActive =
            Boolean(activeNodeId) &&
            (link.from === activeNodeId || link.to === activeNodeId);

          return (
            <line
              key={`${link.from}-${link.to}`}
              x1={from.x}
              y1={from.y}
              x2={to.x}
              y2={to.y}
              stroke={touchesActive ? pulseColor : "var(--color-line-strong)"}
              strokeWidth={touchesActive ? 2.2 : 1.4}
              strokeDasharray={touchesActive ? "5 4" : undefined}
              strokeOpacity={touchesActive ? 0.95 : 0.7}
            />
          );
        })}

        {/* Host nodes */}
        {network.nodes.map((node) => {
          const isActive = node.id === activeNodeId;
          const isHandled = !isActive && handledSet.has(node.id);
          const ringColor = isActive
            ? pulseColor
            : isHandled
              ? "var(--color-ok)"
              : "var(--color-line-strong)";
          const glyphColor = isActive
            ? pulseColor
            : isHandled
              ? "var(--color-ok)"
              : "var(--color-ink-muted)";

          return (
            <g key={node.id} transform={`translate(${node.x} ${node.y})`}>
              {isActive ? (
                <>
                  <circle
                    cx="0"
                    cy="0"
                    r="24"
                    fill={pulseColor}
                    fillOpacity="0.14"
                    stroke={pulseColor}
                    strokeWidth="1.5"
                    strokeOpacity="0.7"
                    className="motion-safe:animate-pulse"
                  />
                  <circle
                    cx="0"
                    cy="0"
                    r="18"
                    fill="none"
                    stroke={pulseColor}
                    strokeWidth="1.2"
                    strokeDasharray="3 3"
                  />
                </>
              ) : null}

              <circle
                cx="0"
                cy="0"
                r="15"
                fill="var(--color-card)"
                stroke={ringColor}
                strokeWidth={isActive ? 2.2 : 1.5}
              />
              <NodeGlyph kind={node.kind} color={glyphColor} />

              {/* Host name label */}
              <rect
                x="-38"
                y="18"
                width="76"
                height="24"
                rx="4"
                fill="var(--color-deep)"
                fillOpacity="0.92"
                stroke={isActive ? pulseColor : "var(--color-line)"}
                strokeWidth="1"
              />
              <text
                x="0"
                y="28"
                textAnchor="middle"
                fill={isActive ? "var(--color-ink)" : "var(--color-ink-muted)"}
                fontSize="8.5"
                fontWeight="700"
                fontFamily="var(--font-ubuntu), sans-serif"
              >
                {node.label}
              </text>
              <text
                x="0"
                y="38"
                textAnchor="middle"
                fill="var(--color-ink-subtle)"
                fontSize="7.5"
                fontFamily="var(--font-jetbrains-mono), monospace"
              >
                {node.ip}
              </text>
            </g>
          );
        })}
      </svg>

      {activeNode && affectedLabel ? (
        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-line bg-deep/90 px-3 py-1.5 text-xs">
          <span className="inline-flex items-center gap-1.5 font-semibold text-ink">
            <span
              aria-hidden="true"
              className="h-2 w-2 rounded-full"
              style={{ backgroundColor: pulseColor }}
            />
            <span>{affectedLabel}:</span>
            <span className="font-mono text-accent">{activeNode.label}</span>
          </span>
          <span className="font-mono text-[11px] text-ink-subtle tabular-nums">
            {activeNode.ip}
          </span>
        </div>
      ) : null}
    </div>
  );
}
