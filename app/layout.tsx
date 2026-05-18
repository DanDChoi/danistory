import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://danistory.vercel.app"),
  title: {
    default: "Danistory | Dan Choi — Backend Developer Portfolio",
    template: "%s | Danistory",
  },
  description: "Backend developer Dan Choi's portfolio & tech blog. Java, Spring, PostgreSQL, query optimization and real-world engineering experience.",
  keywords: ["portfolio", "backend developer", "Java", "Spring", "PostgreSQL", "query optimization", "개발 블로그", "포트폴리오", "백엔드 개발자"],
  authors: [{ name: "Dan Choi" }],
  openGraph: {
    type: "website",
    url: "https://danistory.vercel.app",
    siteName: "Danistory",
    title: "Danistory | Dan Choi — Backend Developer Portfolio",
    description: "Backend developer Dan Choi's portfolio & tech blog. Java, Spring, PostgreSQL, query optimization and real-world engineering experience.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Danistory | Dan Choi — Backend Developer Portfolio",
    description: "Backend developer Dan Choi's portfolio & tech blog.",
  },
  robots: {
    index: true,
    follow: true,
  },
  verification: {
    google: "gTN-suPQVO1C4qpPeYjKM8ooWVuqqyhr4HOKLiX3cKk",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children as React.ReactElement;
}
