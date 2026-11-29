import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const alt = "Mohamed Marzouk — Frontend Engineer Portfolio";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

const geistRegular = readFile(
  join(process.cwd(), "src/app/fonts/Geist-Regular.ttf")
);
const geistBold = readFile(
  join(process.cwd(), "src/app/fonts/Geist-Bold.ttf")
);

export default async function Image() {
  const [regularData, boldData] = await Promise.all([geistRegular, geistBold]);

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "56px 64px",
          background: "#09090b",
          color: "#fafafa",
          fontFamily: "Geist",
          position: "relative",
        }}
      >
        {/* Top ambient bar */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            width: "100%",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "16px",
            }}
          >
            <div
              style={{
                width: "56px",
                height: "56px",
                borderRadius: "14px",
                background: "linear-gradient(135deg, #0ea5e9 0%, #4f46e5 100%)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "24px",
                fontWeight: 700,
                color: "#ffffff",
              }}
            >
              MM
            </div>
            <div
              style={{
                display: "flex",
                flexDirection: "column",
              }}
            >
              <span
                style={{
                  fontSize: "22px",
                  fontWeight: 700,
                  color: "#fafafa",
                }}
              >
                Mohamed Marzouk
              </span>
              <span
                style={{
                  fontSize: "15px",
                  color: "#a1a1aa",
                }}
              >
                mohamedmarzouk.dev
              </span>
            </div>
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "10px",
              padding: "10px 20px",
              borderRadius: "999px",
              background: "rgba(16, 185, 129, 0.12)",
              border: "1px solid rgba(52, 211, 153, 0.3)",
              color: "#6ee7b7",
              fontSize: "16px",
              fontWeight: 700,
            }}
          >
            <div
              style={{
                width: "10px",
                height: "10px",
                borderRadius: "999px",
                background: "#34d399",
              }}
            />
            <span>Available for Work</span>
          </div>
        </div>

        {/* Center Hero Statement */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "20px",
            maxWidth: "960px",
          }}
        >
          <span
            style={{
              fontSize: "18px",
              fontWeight: 700,
              letterSpacing: "0.08em",
              textTransform: "uppercase",
              color: "#38bdf8",
            }}
          >
            Frontend Engineer • React 19 & Next.js
          </span>

          <h1
            style={{
              fontSize: "58px",
              fontWeight: 700,
              lineHeight: 1.12,
              margin: 0,
              color: "#ffffff",
            }}
          >
            Crafting Real-Time, Scalable & High-Performance Web Apps.
          </h1>

          <p
            style={{
              fontSize: "24px",
              lineHeight: 1.4,
              margin: 0,
              color: "#a1a1aa",
            }}
          >
            B2B SaaS Telemetry • Collaborative Marketplaces • Full-Stack Commerce
          </p>
        </div>

        {/* Bottom Stack & Projects Strip */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            paddingTop: "24px",
            borderTop: "1px solid #27272a",
          }}
        >
          <div style={{ display: "flex", gap: "12px" }}>
            {["Next.js", "TypeScript", "Tailwind CSS", "WebSockets"].map(
              (item) => (
                <span
                  key={item}
                  style={{
                    padding: "8px 16px",
                    borderRadius: "10px",
                    background: "#18181b",
                    border: "1px solid #27272a",
                    color: "#e4e4e7",
                    fontSize: "16px",
                  }}
                >
                  {item}
                </span>
              )
            )}
          </div>

          <span
            style={{
              fontSize: "16px",
              color: "#38bdf8",
              fontWeight: 700,
            }}
          >
            TelNova • Eshare Books • MERN E-Commerce
          </span>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        {
          name: "Geist",
          data: regularData,
          style: "normal",
          weight: 400,
        },
        {
          name: "Geist",
          data: boldData,
          style: "normal",
          weight: 700,
        },
      ],
    }
  );
}
