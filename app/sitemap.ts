import type { MetadataRoute } from "next";
import { getCaseStudyProjects } from "@/lib/project-utils";
import { siteConfig } from "@/lib/site-config";

function absoluteUrl(path: string): string {
  return new URL(path, siteConfig.url).toString();
}

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = ["/", "/projects", "/resume"].map((path) => ({
    url: absoluteUrl(path),
  }));

  const projectRoutes = getCaseStudyProjects().map((project) => ({
    url: absoluteUrl(`/projects/${project.slug}`),
  }));

  return [...staticRoutes, ...projectRoutes];
}
