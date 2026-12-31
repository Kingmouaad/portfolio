import type { MetadataRoute } from "next";
import { projects } from "@/content";
import { site } from "@/seo";
import { servicePath, services } from "@/services";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const languages = { en: site, fr: `${site}/fr` };
  return [
    { url: site, alternates: { languages } },
    { url: `${site}/fr`, alternates: { languages } },
    ...[["/services", "/fr/services"], ...services.map((s) => [servicePath(s), servicePath(s, true)])].flatMap(([en, fr]) => {
      const both = { en: site + en, fr: site + fr };
      return Object.values(both).map((url) => ({ url, alternates: { languages: both } }));
    }),
    { url: `${site}/projects` },
    { url: `${site}/about` },
    ...projects.map((p) => ({ url: `${site}/work/${p.slug}`, images: p.cover ? [site + p.cover] : undefined })),
  ];
}
