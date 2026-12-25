import type { Metadata } from "next";
import { me, projects, type Project } from "@/content";

export const site = "https://benmaltimouaad.com";
const languages = { en: "/", fr: "/fr", "x-default": "/" };

/** Everything a page tells search engines and link previews. Pictures are 1200 by 630, in public/og. */
export function meta({ title, description, path, image = "home", french = false }: { title: string; description: string; path: string; image?: string; french?: boolean }): Metadata {
  const images = [{ url: `/og/${image}.jpg`, width: 1200, height: 630, alt: title }];
  return {
    title: { absolute: title },
    description,
    // Only the home page exists in both languages.
    alternates: { canonical: path, languages: path === "/" || path === "/fr" ? languages : undefined },
    openGraph: { type: "website", siteName: me.fullName, title, description, url: path, locale: french ? "fr_DZ" : "en_US", images },
    twitter: { card: "summary_large_image", title, description, images },
  };
}

const person = { "@id": `${site}/#person` };

/** Facts in the format Google reads: https://schema.org */
export const personData = {
  "@type": "Person",
  ...person,
  name: me.fullName,
  alternateName: me.otherNames,
  url: site,
  image: `${site}/og/home.jpg`,
  jobTitle: ["Software engineer", "Web developer", "Data engineer", "Data scientist"],
  description: me.intro,
  address: { "@type": "PostalAddress", addressLocality: "Mostaganem", addressCountry: "DZ" },
  sameAs: [me.github, me.linkedin],
  knowsAbout: me.skills.flatMap(([, list]) => list.split(", ")),
};

export const websiteData = { "@type": "WebSite", "@id": `${site}/#website`, url: site, name: me.fullName, alternateName: ["Benmalti Mouaad", "benmaltimouaad.com"], inLanguage: ["en", "fr"], publisher: person };

export const projectListData = {
  "@type": "ItemList",
  itemListElement: projects.map((p, i) => ({ "@type": "ListItem", position: i + 1, name: p.title, url: `${site}/work/${p.slug}` })),
};

export const projectData = (p: Project) => [
  {
    "@type": "SoftwareSourceCode",
    name: p.title,
    description: p.line,
    url: `${site}/work/${p.slug}`,
    codeRepository: p.code,
    ...(p.cover && { image: `${site}${p.cover}` }),
    dateCreated: p.year,
    keywords: p.stack,
    author: { "@type": "Person", ...person, name: me.fullName, url: site },
  },
  {
    "@type": "BreadcrumbList",
    itemListElement: [["Home", site], ["Projects", `${site}/projects`], [p.title, `${site}/work/${p.slug}`]]
      .map(([name, item], i) => ({ "@type": "ListItem", position: i + 1, name, item })),
  },
];

export function JsonLd({ data }: { data: object[] }) {
  const json = JSON.stringify({ "@context": "https://schema.org", "@graph": data }).replace(/</g, "\\u003c");
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />;
}
