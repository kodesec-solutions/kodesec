import type { Metadata } from "next";
import { getSite, getMember, type Post, type Lesson, type AcademyTrack, type Service } from "@/lib/content/loaders";

export const SITE_URL = "https://kodesec.com";
export const ORG_ID = `${SITE_URL}/#organization`;
const abs = (p: string) => (p.startsWith("http") ? p : `${SITE_URL}${p}`);

/** The site-wide share card (app/opengraph-image.tsx), used when a page has no image of its own. */
const DEFAULT_OG = {
  url: `${SITE_URL}/opengraph-image`,
  width: 1200,
  height: 630,
  type: "image/png",
  alt: "Kodesec: penetration testing, secure engineering and a free security academy",
};

/**
 * One helper for every page's metadata. Title pattern: "<Topic> | Kodesec" (template in app/layout.tsx),
 * so pages pass only their topic.
 */
export function buildMetadata(opts: {
  title?: string;
  description: string;
  path: string;
  image?: string | null;
  type?: "website" | "article";
  publishedTime?: string;
  modifiedTime?: string;
  authors?: string[];
  section?: string;
  tags?: string[];
  noindex?: boolean;
}): Metadata {
  // A page that sets its own `openGraph` replaces the root one, so the default card has to be set here.
  const images = [opts.image ? { url: abs(opts.image) } : DEFAULT_OG];
  return {
    ...(opts.title ? { title: opts.title } : {}),
    description: opts.description,
    alternates: { canonical: opts.path },
    openGraph: {
      type: opts.type ?? "website",
      url: abs(opts.path),
      siteName: "Kodesec",
      locale: "en_US",
      ...(opts.title ? { title: `${opts.title} | Kodesec` } : {}),
      description: opts.description,
      images,
      ...(opts.publishedTime
        ? {
            publishedTime: opts.publishedTime,
            modifiedTime: opts.modifiedTime,
            ...(opts.authors?.length ? { authors: opts.authors } : {}),
            ...(opts.section ? { section: opts.section } : {}),
            ...(opts.tags?.length ? { tags: opts.tags } : {}),
          }
        : {}),
    },
    twitter: {
      card: "summary_large_image",
      ...(opts.title ? { title: `${opts.title} | Kodesec` } : {}),
      description: opts.description,
      images: images.map((i) => i.url),
    },
    ...(opts.noindex ? { robots: { index: false, follow: true } } : {}),
  };
}

// ------------------------------------------------------------------ JSON-LD builders

export function organizationLd() {
  const site = getSite();
  return {
    "@context": "https://schema.org",
    "@type": ["Organization", "ProfessionalService"],
    "@id": ORG_ID,
    name: site.name,
    legalName: site.legalName,
    url: SITE_URL,
    logo: abs("/brand/kodesec-mark.svg"),
    image: abs("/brand/kodesec-mark.svg"),
    email: site.email,
    description: site.description,
    telephone: site.phone,
    address: {
      "@type": "PostalAddress",
      streetAddress: site.address.street,
      addressLocality: site.address.city,
      postalCode: site.address.postcode,
      addressCountry: site.address.country,
    },
    areaServed: ["GB", "BD", "Worldwide"],
    knowsAbout: ["Penetration testing", "Application security", "Cloud security", "DevSecOps", "Secure software development", "OWASP Top 10"],
    sameAs: site.social.map((s) => s.href),
  };
}

/** Client reviews as schema.org Review nodes about the organisation. No ratings: we don't invent numbers. */
export function reviewsLd() {
  const site = getSite();
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    "@id": `${SITE_URL}/#reviews`,
    name: "Kodesec client reviews",
    itemListElement: site.testimonials.map((t, i) => ({
      "@type": "ListItem",
      position: i + 1,
      item: {
        "@type": "Review",
        itemReviewed: { "@id": ORG_ID, "@type": "ProfessionalService", name: site.name, url: SITE_URL },
        author: {
          "@type": "Person",
          name: t.name,
          jobTitle: t.role,
          worksFor: { "@type": "Organization", name: t.company },
        },
        reviewBody: t.quote,
        about: t.project,
      },
    })),
  };
}

export function websiteLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${SITE_URL}/#website`,
    url: SITE_URL,
    name: "Kodesec",
    publisher: { "@id": ORG_ID },
  };
}

export function breadcrumbLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [{ name: "Home", path: "/" }, ...items].map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.name,
      item: abs(it.path),
    })),
  };
}

function authorsLd(slugs: string[]) {
  return slugs.map((s) => {
    const m = getMember(s);
    if (!m) return { "@type": "Person", name: s };
    if (m.kind === "organization") return { "@id": ORG_ID };
    return { "@type": "Person", name: m.name };
  });
}

export function videoLd(opts: { name: string; description: string; embedUrl: string; thumbnail: string; uploadDate: string; pageUrl: string }) {
  return {
    "@context": "https://schema.org",
    "@type": "VideoObject",
    name: opts.name,
    description: opts.description,
    thumbnailUrl: abs(opts.thumbnail),
    uploadDate: opts.uploadDate,
    embedUrl: opts.embedUrl,
    url: abs(opts.pageUrl),
    publisher: { "@id": ORG_ID },
  };
}

export function articleLd(post: Post) {
  const url = abs(`/blog/${post.slug}`);
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "@id": `${url}#article`,
    headline: post.title,
    description: post.description,
    datePublished: post.date,
    dateModified: post.updated ?? post.date,
    author: authorsLd(post.authors),
    publisher: { "@id": ORG_ID },
    mainEntityOfPage: url,
    image: post.cover ? abs(post.cover) : abs("/opengraph-image"),
    articleSection: post.category,
    keywords: post.tags.join(", "),
    inLanguage: "en",
    wordCount: post.body.trim().split(/\s+/).filter(Boolean).length,
    isPartOf: { "@id": `${SITE_URL}/blog#blog` },
  };
}

export function courseLd(track: AcademyTrack) {
  return {
    "@context": "https://schema.org",
    "@type": "Course",
    name: `${track.title} — Kodesec Academy`,
    description: track.summary,
    url: abs(track.href),
    provider: { "@id": ORG_ID },
    isAccessibleForFree: true,
    inLanguage: "en",
    hasCourseInstance: { "@type": "CourseInstance", courseMode: "online", courseWorkload: `${track.lessonCount} lessons` },
    offers: { "@type": "Offer", price: 0, priceCurrency: "USD", category: "Free" },
  };
}

export function lessonLd(lesson: Lesson, track: AcademyTrack) {
  return {
    "@context": "https://schema.org",
    "@type": "LearningResource",
    name: lesson.title,
    url: abs(lesson.href),
    learningResourceType: "Lesson",
    educationalLevel: lesson.level,
    teaches: lesson.objectives,
    timeRequired: lesson.duration,
    dateModified: lesson.updated,
    isAccessibleForFree: true,
    isPartOf: { "@type": "Course", name: `${track.title} — Kodesec Academy`, url: abs(track.href) },
    author: authorsLd(lesson.authors),
    publisher: { "@id": ORG_ID },
  };
}

export function serviceLd(service: Service) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": abs(`/services/${service.slug}#service`),
    name: service.title,
    description: service.summary,
    provider: { "@id": ORG_ID },
    areaServed: ["BD", "Worldwide"],
    url: abs(`/services/${service.slug}`),
  };
}

export function faqLd(faq: { question: string; answer: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faq.map((q) => ({ "@type": "Question", name: q.question, acceptedAnswer: { "@type": "Answer", text: q.answer } })),
  };
}
