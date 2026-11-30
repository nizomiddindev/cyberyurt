import { ImageResponse } from "next/og";
import { siteConfig } from "@/config/site";
import { getMessages } from "@/locales";

const messages = getMessages();

export const alt = `${siteConfig.siteName} — ${messages.meta.ogAlt}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

function splitWordmark(name: string): [string, string] {
  const match = name.match(/^(.*?)([A-Z][a-z]+)$/);
  if (!match || !match[1]) return [name, ""];
  return [match[1], match[2]];
}

export default function OpenGraphImage() {
  const [prefix, accent] = splitWordmark(siteConfig.siteName);

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#141B2A",
          padding: "72px 84px",
          border: "2px solid #2B3750",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "24px",
          }}
        >
          <svg
            width="76"
            height="76"
            viewBox="0 0 24 24"
            fill="none"
            stroke="#A3E635"
            strokeWidth="2.1"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M3.5 21 14 3" />
            <path d="M20.5 21 10 3" />
            <path d="M15.5 21 12 15l-3.5 6" />
            <path d="M2 21h20" />
          </svg>
          <div
            style={{
              display: "flex",
              fontSize: 76,
              fontWeight: 700,
              letterSpacing: "-0.03em",
              color: "#F9F9FB",
            }}
          >
            <span>{prefix}</span>
            {accent ? <span style={{ color: "#A3E635" }}>{accent}</span> : null}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "24px",
          }}
        >
          <div
            style={{
              width: "96px",
              height: "6px",
              backgroundColor: "#A3E635",
            }}
          />
          <div
            style={{
              fontSize: 38,
              lineHeight: 1.35,
              color: "#B8C0D0",
              maxWidth: "960px",
            }}
          >
            {messages.meta.description}
          </div>
        </div>
      </div>
    ),
    { ...size },
  );
}
