import { ImageResponse } from "next/og";

export const size = {
  width: 64,
  height: 64,
};

export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#3F1521",
          color: "#9DB3D3",
          fontSize: 32,
          fontFamily: "Georgia, serif",
          fontStyle: "italic",
        }}
      >
        B
      </div>
    ),
    { ...size }
  );
}
