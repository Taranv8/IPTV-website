export default function sitemap() {
  const siteUrl = "https://cricfytv.shop";

  return [
    {
      url: siteUrl,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 1,
    },
  ];
}