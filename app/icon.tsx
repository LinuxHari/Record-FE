import { ImageResponse } from "next/og";

export const size = {
  width: 32,
  height: 32,
};
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        borderRadius: 50,
        backgroundColor: "#7137c8",
      }}
    >
      <div
        style={{
          width: 21,
          height: 21,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          border: "2.5px solid white",
          borderRadius: "50%",
        }}
      >
        <div
          style={{
            width: 6,
            height: 6,
            borderRadius: "50%",
            backgroundColor: "white",
          }}
        />
      </div>
    </div>,
    size,
  );
}
