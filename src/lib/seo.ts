import { Project } from "../data/projects";
import { BlogPost } from "../data/blog";
import { CaseStudy } from "../data/caseStudies";
import { ComparisonTopic } from "../data/comparisons";
import { OpenThesisTopic } from "./openTheses";
import { content, Language, Translations } from "./i18n";
import { getLocalizedPath } from "./i18nRouting";

export const SITE_URL = "https://shams-consult.de";
export const DEFAULT_OG_IMAGE = `${SITE_URL}/stadtvilla_mfa_roedermark.jpg`;

export interface SeoMetadata {
  title: string;
  description: string;
  canonicalUrl: string;
  ogImage?: string;
  ogType?: "website" | "article";
  noIndex?: boolean;
  breadcrumbs?: Array<{ name: string; item: string }>;
  article?: {
    publishedTime: string;
    author: string;
    section: string;
  };
  customJsonLd?: Record<string, unknown>;
  alternateLanguages?: Array<{ lang: string; href: string }>;
}

function setMetaTag(attribute: "name" | "property", key: string, content: string) {
  let element = document.querySelector(`meta[${attribute}="${key}"]`) as HTMLMetaElement | null;
  if (!element) {
    element = document.createElement("meta");
    element.setAttribute(attribute, key);
    document.head.appendChild(element);
  }
  element.setAttribute("content", content);
}

function setCanonical(url: string) {
  let link = document.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
  if (!link) {
    link = document.createElement("link");
    link.setAttribute("rel", "canonical");
    document.head.appendChild(link);
  }
  link.setAttribute("href", url);
}

function setAlternateHreflang(lang: string, href: string) {
  let link = document.querySelector(`link[rel="alternate"][hreflang="${lang}"]`) as HTMLLinkElement | null;
  if (!link) {
    link = document.createElement("link");
    link.setAttribute("rel", "alternate");
    link.setAttribute("hreflang", lang);
    document.head.appendChild(link);
  }
  link.setAttribute("href", href);
}

function setRobots(noIndex?: boolean) {
  let robots = document.querySelector('meta[name="robots"]') as HTMLMetaElement | null;
  if (!robots) {
    robots = document.createElement("meta");
    robots.setAttribute("name", "robots");
    document.head.appendChild(robots);
  }
  robots.setAttribute(
    "content",
    noIndex ? "noindex, follow" : "index, follow, max-image-preview:large"
  );
}

function setJsonLd(id: string, data: Record<string, unknown> | null) {
  if (id === "route-detail-schema") {
    const anonymousJsonLdScripts = document.querySelectorAll('script[type="application/ld+json"]:not([id])');
    anonymousJsonLdScripts.forEach((node) => {
      if (node.textContent && node.textContent.includes('"FAQPage"')) {
        node.remove();
      }
    });
  }
  const existing = document.getElementById(id);
  if (!data) {
    if (existing) existing.remove();
    return;
  }
  let script = existing as HTMLScriptElement | null;
  if (!script) {
    script = document.createElement("script");
    script.id = id;
    script.type = "application/ld+json";
    document.head.appendChild(script);
  }
  script.text = JSON.stringify(data).replace(/</g, "\\u003c");
}

export function updatePageSeo(meta: SeoMetadata) {
  // 1. Page Title
  document.title = meta.title;

  // 2. Meta description
  setMetaTag("name", "description", meta.description);

  // 3. Canonical Link
  setCanonical(meta.canonicalUrl);

  // 4. Alternate Hreflang
  if (meta.alternateLanguages && meta.alternateLanguages.length > 0) {
    for (const alt of meta.alternateLanguages) {
      setAlternateHreflang(alt.lang, alt.href);
    }
  }

  // 5. Robots
  setRobots(meta.noIndex);

  // 6. Open Graph
  const image = meta.ogImage
    ? meta.ogImage.startsWith("http")
      ? meta.ogImage
      : `${SITE_URL}${meta.ogImage.startsWith("/") ? "" : "/"}${meta.ogImage}`
    : DEFAULT_OG_IMAGE;

  setMetaTag("property", "og:title", meta.title);
  setMetaTag("property", "og:description", meta.description);
  setMetaTag("property", "og:url", meta.canonicalUrl);
  setMetaTag("property", "og:image", image);
  setMetaTag("property", "og:type", meta.ogType || "website");
  setMetaTag(
    "property",
    "og:locale",
    /https?:\/\/[^/]+\/en(?:\/|$)/.test(meta.canonicalUrl) ? "en_US" : "de_DE"
  );

  // 7. Twitter Card
  setMetaTag("name", "twitter:title", meta.title);
  setMetaTag("name", "twitter:description", meta.description);
  setMetaTag("name", "twitter:image", image);

  // 8. Dynamic Breadcrumbs Schema
  if (meta.breadcrumbs && meta.breadcrumbs.length > 0) {
    const breadcrumbData = {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: meta.breadcrumbs.map((b, idx) => ({
        "@type": "ListItem",
        position: idx + 1,
        name: b.name,
        item: b.item.startsWith("http") ? b.item : `${SITE_URL}${b.item.startsWith("/") ? "" : "/"}${b.item}`,
      })),
    };
    setJsonLd("route-breadcrumb-schema", breadcrumbData);
  } else {
    setJsonLd("route-breadcrumb-schema", null);
  }

  // 9. Custom JSON-LD (e.g. Article / CreativeWork)
  if (meta.customJsonLd) {
    setJsonLd("route-detail-schema", meta.customJsonLd);
  } else {
    setJsonLd("route-detail-schema", null);
  }
}

export function getProjectSeo(project: Project, language: Language = "de"): SeoMetadata {
  const t = content[language];
  const slug = project.slug || project.id;
  const routePath = `/project/${slug}`;
  const title = `${project.title[language]} — ${t.seoMeta.referenceLabel} | Shams Consult`;
  const description = `${project.categoryLabel[language]}: ${project.subtitle[language]} — ${t.seoMeta.locationLabel}: ${project.location[language]} (${project.year}).`;
  const canonicalUrl = `${SITE_URL}${getLocalizedPath(routePath, language)}`;
  const image = project.image.startsWith("http") ? project.image : `${SITE_URL}${project.image.startsWith("/") ? "" : "/"}${project.image}`;

  return {
    title,
    description,
    canonicalUrl,
    ogImage: image,
    ogType: "article",
    breadcrumbs: [
      { name: t.nav.home, item: getLocalizedPath("/", language) },
      { name: t.nav.projects, item: getLocalizedPath("/projects", language) },
      { name: project.title[language], item: getLocalizedPath(routePath, language) },
    ],
    alternateLanguages: [
      { lang: "de", href: `${SITE_URL}/project/${slug}` },
      { lang: "en", href: `${SITE_URL}/en/project/${slug}` },
      { lang: "x-default", href: `${SITE_URL}/project/${slug}` },
    ],
    customJsonLd: {
      "@context": "https://schema.org",
      "@type": "VisualArtwork",
      name: project.title[language],
      description: project.subtitle[language],
      image,
      creator: {
        "@type": "Organization",
        name: "Shams Consult",
        url: SITE_URL,
      },
      locationCreated: {
        "@type": "Place",
        name: project.location[language],
      },
      dateCreated: project.year,
    },
  };
}

export function getBlogPostSeo(post: BlogPost, language: Language = "de"): SeoMetadata {
  const t = content[language];
  const routePath = `/blog/${post.slug}`;
  const title = `${post.title[language]} | Shams Consult ${t.seoMeta.journalLabel}`;
  const description = post.excerpt[language];
  const canonicalUrl = `${SITE_URL}${getLocalizedPath(routePath, language)}`;
  const image = post.image.startsWith("http") ? post.image : `${SITE_URL}${post.image.startsWith("/") ? "" : "/"}${post.image}`;

  return {
    title,
    description,
    canonicalUrl,
    ogImage: image,
    ogType: "article",
    breadcrumbs: [
      { name: t.nav.home, item: getLocalizedPath("/", language) },
      { name: t.seoMeta.journalLabel, item: getLocalizedPath("/blog", language) },
      { name: post.title[language], item: getLocalizedPath(routePath, language) },
    ],
    alternateLanguages: [
      { lang: "de", href: `${SITE_URL}/blog/${post.slug}` },
      { lang: "en", href: `${SITE_URL}/en/blog/${post.slug}` },
      { lang: "x-default", href: `${SITE_URL}/blog/${post.slug}` },
    ],
    article: {
      publishedTime: post.isoDate,
      author: "Dipl.-Ing. Majeed Shams",
      section: post.category[language],
    },
    customJsonLd: (() => {
      const blogPostingSchema = {
        "@type": "BlogPosting",
        headline: post.title[language],
        description: post.quickAnswer ? post.quickAnswer[language] : post.excerpt[language],
        inLanguage: language,
        image,
        datePublished: post.isoDate,
        dateModified: post.isoDate,
        mainEntityOfPage: {
          "@type": "WebPage",
          "@id": canonicalUrl,
        },
        author: {
          "@type": "Person",
          name: "Dipl.-Ing. Majeed Shams",
          jobTitle: t.seoMeta.authorJobTitle,
          url: `${SITE_URL}${getLocalizedPath("/founder", language)}`,
        },
        publisher: {
          "@type": "Organization",
          name: "Shams Consult",
          logo: {
            "@type": "ImageObject",
            url: `${SITE_URL}/logo.png`,
          },
        },
      };

      if (post.faqs && post.faqs.length > 0) {
        return {
          "@context": "https://schema.org",
          "@graph": [
            blogPostingSchema,
            {
              "@type": "FAQPage",
              mainEntity: post.faqs.map((faq) => ({
                "@type": "Question",
                name: faq.question[language],
                acceptedAnswer: {
                  "@type": "Answer",
                  text: faq.answer[language],
                },
              })),
            },
          ],
        };
      }

      return {
        "@context": "https://schema.org",
        ...blogPostingSchema,
      };
    })(),
  };
}

export function getCaseStudySeo(caseStudy: CaseStudy, language: Language = "de"): SeoMetadata {
  const t = content[language];
  const routePath = `/case-study/${caseStudy.id}`;
  const title = `${t.seoMeta.caseStudyPrefix}: ${caseStudy.projectTitle[language]} | Shams Consult`;
  const description = `${caseStudy.subtitle[language]} — ${caseStudy.rating}${t.seoMeta.ratingSuffix} ${caseStudy.reviewerName}.`;
  const canonicalUrl = `${SITE_URL}${getLocalizedPath(routePath, language)}`;

  return {
    title,
    description,
    canonicalUrl,
    ogImage: DEFAULT_OG_IMAGE,
    ogType: "article",
    breadcrumbs: [
      { name: t.nav.home, item: getLocalizedPath("/", language) },
      { name: t.routes.clients.breadcrumb, item: getLocalizedPath("/clients", language) },
      { name: caseStudy.projectTitle[language], item: getLocalizedPath(routePath, language) },
    ],
    alternateLanguages: [
      { lang: "de", href: `${SITE_URL}/case-study/${caseStudy.id}` },
      { lang: "en", href: `${SITE_URL}/en/case-study/${caseStudy.id}` },
      { lang: "x-default", href: `${SITE_URL}/case-study/${caseStudy.id}` },
    ],
    customJsonLd: {
      "@context": "https://schema.org",
      "@type": "Review",
      name: caseStudy.projectTitle[language],
      reviewBody: caseStudy.reviewText,
      reviewRating: {
        "@type": "Rating",
        ratingValue: caseStudy.rating,
        bestRating: 5,
        worstRating: 1,
      },
      author: {
        "@type": "Person",
        name: caseStudy.reviewerName,
      },
      itemReviewed: {
        "@type": "Organization",
        name: "Shams Consult",
        url: SITE_URL,
      },
    },
  };
}

export function getComparisonSeo(
  topic: ComparisonTopic,
  language: Language = "de",
  isHubRoot = false
): SeoMetadata {
  const t = content[language];
  const routePath = isHubRoot ? "/vergleich" : `/vergleich/${topic.slug}`;
  const localizedRoute = getLocalizedPath(routePath, language);
  const localizedHub = getLocalizedPath("/vergleich", language);
  const title = isHubRoot
    ? t.seoMeta.comparisonsHubTitle
    : topic.metaTitle[language] ?? topic.metaTitle.de;
  const description = isHubRoot
    ? t.seoMeta.comparisonsHubDesc
    : topic.metaDescription[language] ?? topic.metaDescription.de;

  const breadcrumbs = isHubRoot
    ? [
        { name: t.nav.home, item: getLocalizedPath("/", language) },
        { name: t.seoMeta.comparisonsBreadcrumb, item: localizedHub },
      ]
    : [
        { name: t.nav.home, item: getLocalizedPath("/", language) },
        { name: t.seoMeta.comparisonsBreadcrumb, item: localizedHub },
        { name: topic.badge[language] ?? topic.badge.de, item: localizedRoute },
      ];

  return {
    title,
    description,
    canonicalUrl: `${SITE_URL}${localizedRoute}`,
    breadcrumbs,
    alternateLanguages: [
      { lang: "de", href: `${SITE_URL}${routePath}` },
      { lang: "en", href: `${SITE_URL}/en${routePath}` },
      { lang: "x-default", href: `${SITE_URL}${routePath}` },
    ],
    ...(topic.faqs && topic.faqs.length > 0
      ? {
          customJsonLd: {
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: topic.faqs.map((faq) => ({
              "@type": "Question",
              name: faq.question[language] ?? faq.question.de,
              acceptedAnswer: {
                "@type": "Answer",
                text: faq.answer[language] ?? faq.answer.de,
              },
            })),
          },
        }
      : {}),
  };
}

export function getResearchTopicSeo(
  topic: OpenThesisTopic,
  language: Language = "de",
  t: Translations["researchTopicPage"]
): SeoMetadata {
  const dict = content[language];
  const dePath = `/forschung/${topic.slug}`;
  const enPath = `/en/research/${topic.slug}`;
  const currentPath = getLocalizedPath(`/research/${topic.slug}`, language);
  const title = `${topic.title} | ${dict.seoMeta.researchTopicTitleSuffix}`;

  return {
    title,
    description: topic.teaser,
    canonicalUrl: `${SITE_URL}${currentPath}`,
    breadcrumbs: [
      { name: dict.nav.home, item: getLocalizedPath("/", language) },
      { name: dict.routes.research.breadcrumb, item: getLocalizedPath("/research", language) },
      { name: topic.title, item: currentPath },
    ],
    alternateLanguages: [
      { lang: "de", href: `${SITE_URL}${dePath}` },
      { lang: "en", href: `${SITE_URL}${enPath}` },
      { lang: "x-default", href: `${SITE_URL}${dePath}` },
    ],
    customJsonLd: {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "ResearchProject",
          name: topic.title,
          headline: topic.subtitle,
          description: topic.teaser,
          url: `${SITE_URL}${currentPath}`,
          funder: {
            "@type": "EducationalOrganization",
            name: "Frankfurt University of Applied Sciences",
            alternateName: "Frankfurt UAS",
            department: "Fachbereich 1: Architektur, Bauingenieurwesen, Geomatik",
          },
          provider: {
            "@type": "ProfessionalService",
            name: "Shams Consult — Architektur & Stadtplanung",
            url: SITE_URL,
            founder: {
              "@type": "Person",
              name: "Dipl.-Ing. (FH) Majeed Shams M.Eng.",
              jobTitle: "Architekt, Stadtplaner & Dozent",
            },
          },
          educationalCredentialAwarded: topic.degrees,
          about: topic.disciplines.map((d) => ({
            "@type": "Thing",
            name: d,
          })),
        },
        {
          "@type": "FAQPage",
          mainEntity: t.faqs.map((faq) => ({
            "@type": "Question",
            name: faq.question,
            acceptedAnswer: {
              "@type": "Answer",
              text: faq.answer,
            },
          })),
        },
      ],
    },
  };
}
