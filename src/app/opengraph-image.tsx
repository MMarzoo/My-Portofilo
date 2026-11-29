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
          background: "#141413",
          color: "#F2EFE9",
          fontFamily: "Geist",
        }}
      >
        {/* Top Masthead Rule */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            width: "100%",
            paddingBottom: "24px",
            borderBottom: "1px solid #2C2A27",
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
                width: "48px",
                height: "48px",
                border: "1px solid #2C2A27",
                background: "#1C1B19",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "20px",
                fontWeight: 700,
                color: "#F2EFE9",
              }}
            >
              <span>MM</span>
              <span style={{ color: "#F0525B" }}>.</span>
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
                  color: "#F2EFE9",
                }}
              >
                Mohamed Marzouk
              </span>
              <span
                style={{
                  fontSize: "14px",
                  letterSpacing: "0.08em",
                  color: "#A8A29E",
                }}
              >
                EDITION 2026 / CAIRO, EGYPT
              </span>
            </div>
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "10px",
              padding: "8px 18px",
              border: "1px solid #F0525B",
              color: "#F0525B",
              fontSize: "14px",
              fontWeight: 700,
              letterSpacing: "0.1em",
            }}
          >
            <div
              style={{
                width: "8px",
                height: "8px",
                borderRadius: "999px",
                background: "#F0525B",
              }}
            />
            <span>OPEN TO WORK — LIVE</span>
          </div>
        </div>

        {/* Center Editorial Headline */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "18px",
            maxWidth: "980px",
          }}
        >
          <span
            style={{
              fontSize: "16px",
              fontWeight: 700,
              letterSpacing: "0.14em",
              color: "#F0525B",
            }}
          >
            01 — FRONTEND ENGINEER / REACT / NEXT.JS / WEBSOCKETS
          </span>

          <h1
            style={{
              fontSize: "58px",
              fontWeight: 700,
              lineHeight: 1.08,
              margin: 0,
              color: "#F2EFE9",
            }}
          >
            Crafting Real-Time, Scalable & High-Performance Web Apps.
          </h1>

          <p
            style={{
              fontSize: "22px",
              lineHeight: 1.4,
              margin: 0,
              color: "#A8A29E",
            }}
          >
            Editorial engineering dossiers: TelNova B2B SaaS, Eshare Books & MERN Commerce.
          </p>
        </div>

        {/* Bottom Index Strip */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            paddingTop: "24px",
            borderTop: "1px solid #2C2A27",
          }}
        >
          <div style={{ display: "flex", gap: "16px", fontSize: "16px" }}>
            <span style={{ color: "#F2EFE9", fontWeight: 700 }}>
              +35% API SPEED
            </span>
            <span style={{ color: "#2C2A27" }}>/</span>
            <span style={{ color: "#F2EFE9", fontWeight: 700 }}>
              +35% SYNC SPEED
            </span>
            <span style={{ color: "#2C2A27" }}>/</span>
            <span style={{ color: "#F0525B", fontWeight: 700 }}>
              -20% DROP-OFFS
            </span>
          </div>

          <span
            style={{
              fontSize: "15px",
              letterSpacing: "0.08em",
              color: "#A8A29E",
            }}
          >
            MOHAMEDMARZOUK.DEV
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
