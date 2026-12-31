import type { Metadata } from "next";
import { me, projects, type Project } from "@/content";
import { hub, servicePath, services, type Service } from "@/services";

export const site = "https://benmaltimouaad.com";
export const homes = { en: "/", fr: "/fr" };

/** Everything a page tells search engines and link previews. Pictures are 1200 by 630, in public/og. */
export function meta({ title, description, path, image = "home", french = false, languages }: { title: string; description: string; path: string; image?: string; french?: boolean; languages?: { en: string; fr: string } }): Metadata {
  const images = [{ url: `/og/${image}.jpg`, width: 1200, height: 630, alt: title }];
  return {
    title: { absolute: title },
    description,
    // Only pages that exist in both languages pass `languages`; each must list both, itself included.
    alternates: { canonical: path, languages: languages && { ...languages, "x-default": languages.en } },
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
  image: `${site}${me.photo}`,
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

export const serviceData = (s: Service, french: boolean) => {
  const t = french ? s.fr : s.en;
  const url = site + servicePath(s, french);
  return [
    { "@type": "Service", name: t.name, serviceType: t.title, description: t.description, url, provider: person, areaServed: "Worldwide" },
    {
      "@type": "BreadcrumbList",
      itemListElement: [[french ? "Accueil" : "Home", french ? `${site}/fr` : site], ["Services", `${site}${french ? "/fr" : ""}/services`], [t.name, url]].map(([name, item], i) => ({ "@type": "ListItem", position: i + 1, name, item })),
    },
  ];
};

export const servicesData = (french: boolean) => [
  { "@type": "CollectionPage", name: (french ? hub.fr : hub.en).title, url: `${site}${french ? "/fr" : ""}/services`, inLanguage: french ? "fr" : "en", about: person },
  { "@type": "ItemList", itemListElement: services.map((s, i) => ({ "@type": "ListItem", position: i + 1, name: (french ? s.fr : s.en).name, url: site + servicePath(s, french) })) },
];

export function JsonLd({ data }: { data: object[] }) {
  const json = JSON.stringify({ "@context": "https://schema.org", "@graph": data }).replace(/</g, "\\u003c");
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />;
}
