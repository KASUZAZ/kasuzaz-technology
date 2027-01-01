import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: "https://kasuzaz.my/" },
    { url: "https://kasuzaz.my/privacy" },
  ];
}
