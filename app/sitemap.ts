import type { MetadataRoute } from "next";
import { projects } from "@/content";
import { site } from "@/seo";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const languages = { en: site, fr: `${site}/fr` };
  return [
    { url: site, alternates: { languages } },
    { url: `${site}/fr`, alternates: { languages } },
    { url: `${site}/projects` },
    { url: `${site}/about` },
    ...projects.map((p) => ({ url: `${site}/work/${p.slug}`, images: p.cover ? [site + p.cover] : undefined })),
  ];
}
