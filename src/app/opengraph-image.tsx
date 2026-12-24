import { ImageResponse } from "next/og";
import { portfolio as p } from "@/content/portfolio";
export default function Card() {
  return new ImageResponse(
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        padding: 90,
        width: "100%",
        height: "100%",
        background: "#090d12",
        color: "white",
        fontSize: 82,
      }}
    >
      {p.name}
      <span style={{ color: "#63bcff", fontSize: 54, marginTop: 24 }}>
        {p.role}
      </span>
    </div>,
  );
}
