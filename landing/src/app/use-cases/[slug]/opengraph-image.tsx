import { ImageResponse } from "next/og";
import { caseStudies } from "@/content/case-studies";
import { siteConfig } from "@/content/site-config";
import { loadOgFonts } from "@/lib/og-fonts";

export const alt = "OpenZync Reference Architecture";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

interface Props {
  params: Promise<{ slug: string }>;
}

export default async function Image({ params }: Props) {
  const { slug } = await params;
  const study = caseStudies.find((cs) => cs.slug === slug);
  const fonts = await loadOgFonts();

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          background: "linear-gradient(135deg, #0B0D12 0%, #12151C 100%)",
          padding: 80,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", marginBottom: 40 }}>
          <svg width="36" height="36" viewBox="0 0 48 48" fill="none">
            <circle cx="24" cy="24" r="22" stroke="#78A9F2" strokeWidth="4" />
            <path
              d="M16 24 L22 30 L32 18"
              stroke="#78A9F2"
              strokeWidth="4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <span
            style={{
              fontSize: 20,
              fontWeight: 600,
              color: "#8A93A6",
              marginLeft: 12,
              fontFamily: "IBM Plex Mono",
              letterSpacing: 2,
            }}
          >
            {siteConfig.name}
          </span>
        </div>
        <div
          style={{
            flex: 1,
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
          }}
        >
          {study?.category && (
            <span
              style={{
                fontSize: 16,
                fontWeight: 400,
                color: "#4C6A9C",
                textTransform: "uppercase",
                letterSpacing: 3,
                marginBottom: 12,
                fontFamily: "IBM Plex Mono",
              }}
            >
              {study.category} — reference architecture
            </span>
          )}
          <h1
            style={{
              fontSize: 48,
              fontWeight: 500,
              color: "#E7E9EE",
              margin: 0,
              marginBottom: 16,
              lineHeight: 1.2,
              fontFamily: "Fraunces",
            }}
          >
            {study?.title ?? "Reference Architecture"}
          </h1>
          <p
            style={{
              fontSize: 22,
              color: "#8A93A6",
              margin: 0,
              lineHeight: 1.4,
              fontFamily: "IBM Plex Sans",
            }}
          >
            {study?.excerpt ?? ""}
          </p>
        </div>
      </div>
    ),
    { width: 1200, height: 630, fonts },
  );
}
