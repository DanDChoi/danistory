import { ImageResponse } from "next/og";

export const runtime = "edge";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OGImage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const e = locale === "en";

  return new ImageResponse(
    (
      <div
        style={{
          width: 1200,
          height: 630,
          background: "#ffffff",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "72px 100px",
          fontFamily: "sans-serif",
        }}
      >
        {/* 상단 accent bar */}
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            height: 5,
            background: "linear-gradient(90deg, #1D4ED8, #60A5FA)",
          }}
        />

        {/* 역할 */}
        <div style={{ display: "flex", marginBottom: 20 }}>
          <span style={{ fontSize: 22, fontWeight: 500, color: "#2563EB" }}>
            {e ? "Backend Developer" : "백엔드 개발자"}
          </span>
        </div>

        {/* 이름 — hero의 "Dan | 최대현" 구조 */}
        <div style={{ display: "flex", alignItems: "center", gap: 20, marginBottom: 24 }}>
          <span style={{ fontSize: 88, fontWeight: 700, color: "#111827", letterSpacing: -2 }}>
            Dan
          </span>
          <span style={{ fontSize: 88, fontWeight: 300, color: "#D1D5DB" }}>|</span>
          <span style={{ fontSize: 88, fontWeight: 700, color: "#1D4ED8", letterSpacing: -2 }}>
            {e ? "Choi" : "최대현"}
          </span>
        </div>

        {/* tagline */}
        <div style={{ display: "flex", marginBottom: 36 }}>
          <span style={{ fontSize: 26, color: "#6B7280", fontWeight: 400 }}>
            {e
              ? "Solving performance problems with data and logic."
              : "데이터와 논리로 성능 문제를 해결합니다."}
          </span>
        </div>

        {/* 기술 스택 pills */}
        <div style={{ display: "flex", gap: 12 }}>
          {["Java", "Spring", "PostgreSQL", "AWS", "Query Optimization"].map((tag) => (
            <div
              key={tag}
              style={{
                display: "flex",
                alignItems: "center",
                background: "#F3F4F6",
                borderRadius: 9999,
                padding: "10px 22px",
                fontSize: 20,
                color: "#374151",
                fontWeight: 500,
              }}
            >
              {tag}
            </div>
          ))}
        </div>

        {/* 하단 */}
        <div
          style={{
            position: "absolute",
            bottom: 40,
            right: 100,
            display: "flex",
            fontSize: 22,
            color: "#9CA3AF",
          }}
        >
          danistory.vercel.app
        </div>
      </div>
    ),
    { ...size }
  );
}
