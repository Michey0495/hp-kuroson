import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "黒尊 | 高知の郷土料理・おまかせの名店";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          width: "100%",
          height: "100%",
          backgroundColor: "#0A0A0A",
          position: "relative",
        }}
      >
        {/* Gold accent line */}
        <div
          style={{
            width: 80,
            height: 1,
            background: "linear-gradient(90deg, transparent, #C9A96E, transparent)",
            marginBottom: 40,
            display: "flex",
          }}
        />
        <div
          style={{
            fontSize: 16,
            letterSpacing: "0.5em",
            color: "#C9A96E",
            marginBottom: 20,
            display: "flex",
          }}
        >
          高知・本町
        </div>
        <div
          style={{
            fontSize: 80,
            fontWeight: 700,
            color: "#F0E6D6",
            letterSpacing: "0.15em",
            marginBottom: 20,
            display: "flex",
          }}
        >
          黒尊
        </div>
        <div
          style={{
            fontSize: 14,
            letterSpacing: "0.4em",
            color: "#B8AFA0",
            marginBottom: 40,
            display: "flex",
          }}
        >
          KUROSON
        </div>
        <div
          style={{
            fontSize: 18,
            letterSpacing: "0.15em",
            color: "rgba(240, 230, 214, 0.7)",
            display: "flex",
          }}
        >
          土佐の恵みを、大将の手で。
        </div>
        <div
          style={{
            width: 60,
            height: 1,
            background: "linear-gradient(90deg, transparent, #C9A96E, transparent)",
            marginTop: 40,
            display: "flex",
          }}
        />
      </div>
    ),
    { ...size }
  );
}
