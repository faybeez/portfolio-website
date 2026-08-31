import { MetadataRoute } from "next";
import { projects } from "@/content/projects";
import { writingEntries } from "@/content/writing";

const siteUrl = "https://[YOUR-DOMAIN].vercel.app";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = ["", "/about", "/projects", "/experience", "/writing", "/contact"].map((route) => ({ //removed "/resume"
    url: `${siteUrl}${route}`, lastModified: new Date(), changeFrequency: "monthly" as const, priority: route === "" ? 1 : 0.8,
  }));
  const projectRoutes = projects.map((p) => ({ url: `${siteUrl}${p.caseStudyUrl}`, lastModified: new Date(), changeFrequency: "monthly" as const, priority: 0.7 }));
  const writingRoutes = writingEntries.filter((w) => !w.externalUrl).map((w) => ({ url: `${siteUrl}/writing/${w.slug}`, lastModified: new Date(), changeFrequency: "monthly" as const, priority: 0.6 }));
  return [...staticRoutes, ...projectRoutes, ...writingRoutes];
}
