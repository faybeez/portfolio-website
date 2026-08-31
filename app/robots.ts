import { MetadataRoute } from "next";

const siteUrl = "https://[YOUR-DOMAIN].vercel.app";

export default function robots(): MetadataRoute.Robots {
  return { rules: { userAgent: "*", allow: "/" }, sitemap: `${siteUrl}/sitemap.xml` };
}
