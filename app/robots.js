export default function robots() {
  const siteUrl = "https://www.Cricfy tv-app.example";

  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    sitemap: `${siteUrl}/sitemap.xml`,
  };
}
