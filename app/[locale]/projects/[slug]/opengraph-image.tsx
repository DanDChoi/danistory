import { ImageResponse } from "next/og";
import { getProjectBySlug } from "../projectData";

export const runtime = "edge";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OGImage({
  params,
}: {
  params: Promise<{ slug: string; locale: string }>;
}) {
  const { slug, locale } = await params;
  const project = getProjectBySlug(slug, locale);

  if (!project) {
    return new ImageResponse(
      (
        <div
          style={{
            width: 1200,
            height: 630,
            background: "#ffffff",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontFamily: "sans-serif",
            fontSize: 40,
            color: "#6B7280",
          }}
        >
          Danistory · Projects
        </div>
      ),
      { ...size }
    );
  }

  return new ImageResponse(
    (
      <div
        style={{
          width: 1200,
          height: 630,
          background: "#ffffff",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px 80px",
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
            height: 6,
            background: project.accentHex,
          }}
        />

        {/* 상단: 카테고리 + 회사 */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 8,
              background: "#F9FAFB",
              border: "1px solid #E5E7EB",
              borderRadius: 100,
              padding: "6px 18px",
              fontSize: 18,
              color: "#6B7280",
              fontWeight: 500,
            }}
          >
            {project.index} · {project.category}
          </div>
          <span style={{ fontSize: 22, color: "#9CA3AF" }}>
            danistory.vercel.app
          </span>
        </div>

        {/* 프로젝트 제목 */}
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          <div style={{ fontSize: 56, fontWeight: 800, color: "#111827", letterSpacing: -1, lineHeight: 1.1 }}>
            {project.title}
          </div>
          <div style={{ display: "flex", fontSize: 22, color: "#6B7280", fontWeight: 400 }}>
            {project.company} · {project.period}
          </div>
        </div>

        {/* 메트릭 3개 */}
        <div style={{ display: "flex", gap: 16 }}>
          {project.metrics.map((m) => (
            <div
              key={m.label}
              style={{
                flex: 1,
                background: "#F9FAFB",
                border: "1px solid #E5E7EB",
                borderRadius: 16,
                padding: "20px 24px",
                display: "flex",
                flexDirection: "column",
                gap: 6,
              }}
            >
              <span style={{ fontSize: 32, fontWeight: 700, color: "#111827" }}>
                {m.value}
              </span>
              <span style={{ fontSize: 16, color: "#9CA3AF" }}>
                {m.label}
              </span>
            </div>
          ))}
        </div>

        {/* 하단 */}
        <div style={{ display: "flex", justifyContent: "flex-end" }}>
          <div style={{ fontSize: 28, fontWeight: 700, color: project.accentHex }}>
            Danistory
          </div>
        </div>
      </div>
    ),
    { ...size }
  );
}
