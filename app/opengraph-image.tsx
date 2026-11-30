import { ImageResponse } from "next/og";

import { site } from "@/content/site";

export const alt = "ortaui — quiet components for shadcn, built on Base UI";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        padding: 96,
        gap: 32,
        background: "#f7f7f8",
        color: "#23222a",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
        <svg
          aria-hidden="true"
          width="88"
          height="88"
          viewBox="0 0 100 100"
          fill="none"
        >
          <path
            d="M61.39 3.78A47.6 47.6 0 1 0 96.22 38.61A30 30 0 1 1 61.39 3.78Z"
            fill="#23222a"
            fillOpacity=".25"
            stroke="#23222a"
            strokeWidth="4.8"
            strokeLinejoin="round"
          />
        </svg>
        <div style={{ fontSize: 64, fontWeight: 500, letterSpacing: -2 }}>
          {site.name}
        </div>
      </div>
      <div
        style={{
          fontSize: 76,
          fontWeight: 500,
          letterSpacing: -3,
          lineHeight: 1.05,
        }}
      >
        Quiet components for shadcn
      </div>
      <div style={{ fontSize: 32, color: "#6b6a73", maxWidth: 900 }}>
        Built on Base UI. Soft surfaces, corners from square to pill, and calm
        motion.
      </div>
    </div>,
    size,
  );
}
