import { ImageResponse } from "next/og";

export const alt =
  "Blue Orchid Independent Living Facility in Palm Bay, Florida";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default async function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background:
            "linear-gradient(145deg, #12253c 0%, #1a3352 55%, #243f5f 100%)",
          padding: "64px 72px",
          color: "#f7fafc",
          position: "relative",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            position: "absolute",
            right: -80,
            top: -60,
            width: 420,
            height: 420,
            borderRadius: 999,
            background: "rgba(122, 155, 196, 0.14)",
            display: "flex",
          }}
        />
        <div
          style={{
            position: "absolute",
            right: 80,
            bottom: -120,
            width: 320,
            height: 320,
            borderRadius: 999,
            background: "rgba(201, 184, 160, 0.1)",
            display: "flex",
          }}
        />

        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 16,
          }}
        >
          <div
            style={{
              width: 56,
              height: 56,
              borderRadius: 999,
              background: "rgba(215, 228, 242, 0.14)",
              border: "1px solid rgba(215, 228, 242, 0.28)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "#d7e4f2",
              fontSize: 22,
              fontFamily: "Georgia, serif",
              letterSpacing: "0.04em",
            }}
          >
            BO
          </div>
          <div
            style={{
              fontSize: 20,
              letterSpacing: "0.24em",
              textTransform: "uppercase",
              color: "#7a9bc4",
              fontFamily: "Arial, sans-serif",
            }}
          >
            Palm Bay, Florida
          </div>
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 14,
          }}
        >
          <div
            style={{
              fontSize: 88,
              lineHeight: 1,
              fontWeight: 500,
              letterSpacing: "-0.03em",
              fontFamily: "Georgia, serif",
            }}
          >
            Blue Orchid
          </div>
          <div
            style={{
              fontSize: 34,
              lineHeight: 1.25,
              color: "#d7e4f2",
              fontFamily: "Georgia, serif",
            }}
          >
            Independent Living Facility
          </div>
          <div
            style={{
              marginTop: 10,
              width: 88,
              height: 2,
              background: "#c9b8a0",
              display: "flex",
            }}
          />
          <div
            style={{
              marginTop: 10,
              fontSize: 26,
              lineHeight: 1.45,
              color: "rgba(247, 250, 252, 0.84)",
              maxWidth: 760,
              fontFamily: "Arial, sans-serif",
            }}
          >
            Independent living for seniors and veterans, with meals, rooms, and
            a calm place to call home.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-end",
            fontFamily: "Arial, sans-serif",
            fontSize: 22,
            color: "rgba(215, 228, 242, 0.78)",
          }}
        >
          <div>Shared and private rooms · Three meals daily</div>
          <div>(321) 348-2953</div>
        </div>
      </div>
    ),
    {
      ...size,
    },
  );
}
