import { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/admin", "/auth/", "/guestbook", "/en/guestbook", "/projects/print", "/en/projects/print"],
    },
    sitemap: "https://danistory.vercel.app/sitemap.xml",
  };
}
