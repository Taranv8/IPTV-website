export default function sitemap() {
  const siteUrl = "https://www.Cricfy tv-app.example";

  return [
    {
      url: siteUrl,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 1,
    },
  ];
}
