export default function robots() {
  const siteUrl = "https://cricfytv.shop";

  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    sitemap: `${siteUrl}/sitemap.xml`,
  };
}
