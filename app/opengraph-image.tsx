import { ImageResponse } from "next/og";

export const alt = "Forma Studio landing page template";

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    <div
      style={{
        alignItems: "center",
        background: "#183e3a",
        color: "#f4f0e8",
        display: "flex",
        height: "100%",
        justifyContent: "center",
        padding: 48,
        width: "100%",
      }}
    >
      <div
        style={{
          alignItems: "center",
          border: "2px solid #d98c2b",
          display: "flex",
          flexDirection: "column",
          height: "100%",
          justifyContent: "space-between",
          padding: "54px 72px 46px",
          width: "100%",
        }}
      >
        <div
          style={{
            color: "#dce4df",
            display: "flex",
            fontFamily: "sans-serif",
            fontSize: 20,
            fontWeight: 700,
            letterSpacing: "0.22em",
          }}
        >
          EDITORIAL · DIGITAL · TEMPLATE
        </div>

        <div style={{ display: "flex", fontFamily: "sans-serif", fontSize: 124, fontWeight: 700, letterSpacing: "-0.08em" }}>
          FORMA
        </div>

        <div
          style={{
            alignItems: "center",
            display: "flex",
            fontFamily: "sans-serif",
            fontSize: 24,
            justifyContent: "space-between",
            letterSpacing: "0.04em",
            width: "100%",
          }}
        >
          <span>Lorem ipsum dolor sit amet</span>
          <span style={{ color: "#d98c2b", fontWeight: 700 }}>DEMO TEMPLATE</span>
        </div>
      </div>
    </div>,
    size,
  );
}
