import { ImageResponse } from "next/og";
import { content } from "@/content";
import { DEPTH_STOPS, MAX_DEPTH } from "@/theme/depth";

export const alt = `${content.site.name} | ${content.site.tagline}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const night = DEPTH_STOPS[MAX_DEPTH].vars;

export default function OpenGraphImage() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        padding: "0 96px",
        background: `linear-gradient(180deg, ${night["--water"]}, ${night["--water-deep"]})`,
        color: night["--text"],
      }}
    >
      <div
        style={{
          fontSize: 112,
          lineHeight: 1.05,
          letterSpacing: -3,
          display: "flex",
        }}
      >
        {content.site.name}
      </div>
      <div
        style={{
          marginTop: 32,
          fontSize: 44,
          lineHeight: 1.25,
          color: night["--accent"],
          display: "flex",
        }}
      >
        {content.site.tagline}
      </div>
      <div
        style={{
          marginTop: 48,
          width: 160,
          height: 2,
          background: night["--muted"],
          display: "flex",
        }}
      />
    </div>,
    size,
  );
}
