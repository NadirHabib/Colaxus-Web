import { ImageResponse } from "next/og";

export const alt = "Colaxus | Remote Staffing Agency for US & Canadian Businesses";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px",
          background: "linear-gradient(135deg, #0f172a 0%, #1e293b 55%, #172554 100%)",
          color: "#f8fafc",
          fontFamily: "system-ui, sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "18px" }}>
          <div
            style={{
              width: "56px",
              height: "56px",
              borderRadius: "14px",
              background: "linear-gradient(135deg, #22d3ee, #6366f1)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "#06101f",
              fontWeight: 900,
              fontSize: "24px",
            }}
          >
            CX
          </div>
          <div style={{ fontSize: "34px", fontWeight: 900, letterSpacing: "-0.02em", color: "#22d3ee" }}>
            COLAXUS
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <div style={{ fontSize: "58px", fontWeight: 900, lineHeight: 1.1 }}>
            Build Your Dream Team. Without Limits.
          </div>
          <div style={{ fontSize: "26px", color: "#cbd5e1", maxWidth: "900px" }}>
            Vetted remote talent for US &amp; Canadian businesses — 72h shortlist, transparent per-seat pricing.
          </div>
        </div>

        <div style={{ display: "flex", justifyContent: "space-between", fontSize: "22px", color: "#94a3b8" }}>
          <span>colaxus.com</span>
          <span>USA &amp; Canada Remote Staffing</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
