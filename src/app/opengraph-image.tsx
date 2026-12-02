import { ImageResponse } from "next/og";

export const alt = "Social Upliftt — Social Media & Digital Marketing Agency";
export const size = {
  width: 1200,
  height: 630,
};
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
          padding: "64px 72px",
          backgroundColor: "#000000",
          backgroundImage:
            "radial-gradient(circle at 85% 20%, rgba(16, 185, 129, 0.18), transparent 45%), radial-gradient(circle at 15% 85%, rgba(255, 255, 255, 0.08), transparent 45%)",
          color: "#fafafa",
          fontFamily: "sans-serif",
        }}
      >
        {/* Top Bar */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "14px",
              fontSize: "28px",
              fontWeight: 700,
              letterSpacing: "-0.02em",
            }}
          >
            <div
              style={{
                width: "14px",
                height: "14px",
                borderRadius: "9999px",
                backgroundColor: "#10b981",
              }}
            />
            <span>Social Upliftt</span>
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              padding: "10px 20px",
              borderRadius: "9999px",
              border: "1px solid rgba(255, 255, 255, 0.16)",
              backgroundColor: "rgba(255, 255, 255, 0.06)",
              fontSize: "18px",
              fontWeight: 600,
              color: "#d4d4d8",
            }}
          >
            Social Media &amp; Digital Marketing Agency
          </div>
        </div>

        {/* Center Headline */}
        <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          <div
            style={{
              fontSize: "62px",
              fontWeight: 800,
              lineHeight: 1.1,
              letterSpacing: "-0.03em",
              maxWidth: "960px",
            }}
          >
            Drive Real Leads, Sales &amp; Brand Authority on Social Media
          </div>
          <div
            style={{
              fontSize: "26px",
              color: "#a1a1aa",
              maxWidth: "820px",
              lineHeight: 1.4,
            }}
          >
            Instagram Growth · Content Creation · Video Editing · Meta Ads · Web Design
          </div>
        </div>

        {/* Bottom Stats */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid rgba(255, 255, 255, 0.12)",
            paddingTop: "28px",
          }}
        >
          <div style={{ display: "flex", gap: "56px" }}>
            <div style={{ display: "flex", flexDirection: "column" }}>
              <span style={{ fontSize: "34px", fontWeight: 800, color: "#ffffff" }}>
                4+ Years
              </span>
              <span style={{ fontSize: "18px", color: "#a1a1aa" }}>
                Industry Experience
              </span>
            </div>
            <div style={{ display: "flex", flexDirection: "column" }}>
              <span style={{ fontSize: "34px", fontWeight: 800, color: "#ffffff" }}>
                100+
              </span>
              <span style={{ fontSize: "18px", color: "#a1a1aa" }}>
                Businesses Scaled
              </span>
            </div>
            <div style={{ display: "flex", flexDirection: "column" }}>
              <span style={{ fontSize: "34px", fontWeight: 800, color: "#10b981" }}>
                4.2× ROAS
              </span>
              <span style={{ fontSize: "18px", color: "#a1a1aa" }}>
                Average Client Return
              </span>
            </div>
          </div>

          <div
            style={{
              padding: "14px 28px",
              borderRadius: "14px",
              backgroundColor: "#10b981",
              color: "#ffffff",
              fontSize: "20px",
              fontWeight: 700,
            }}
          >
            Book Free Strategy Call
          </div>
        </div>
      </div>
    ),
    {
      ...size,
    },
  );
}
