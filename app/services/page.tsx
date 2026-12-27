import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { Section, SectionHeading } from "@/components/ui/Section";
import { ServiceGrid } from "@/components/services/ServiceGrid";
import JsonLd from "@/components/JsonLd";
import { getServices } from "@/lib/content/loaders";
import { SITE_URL, breadcrumbLd, buildMetadata, faqLd } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Penetration Testing, AppSec & Cloud Security",
  description:
    "Manual penetration testing, secure code and supply chain review, cloud and Kubernetes security, and defence and response — four practices, one founder-led team.",
  path: "/services",
});

export default function ServicesPage() {
  const services = getServices();
  const count = services.reduce((n, s) => n + s.subservices.length, 0);
  return (
    <>
      <JsonLd
        data={[
          breadcrumbLd([{ name: "Services", path: "/services" }]),
          {
            "@context": "https://schema.org",
            "@type": "ItemList",
            name: "Kodesec security services",
            itemListElement: services.flatMap((s, i) => [
              { "@type": "ListItem", position: i + 1, name: s.title, url: `${SITE_URL}/services/${s.slug}` },
            ]),
          },
          faqLd(services.filter((s) => s.answer).map((s) => ({ question: `What is ${s.title.toLowerCase()}?`, answer: s.answer as string }))),
        ]}
      />
      <PageHero
        crumbs={[{ name: "Services" }]}
        eyebrow={`${services.length} practices · ${count} services`}
        title="Everything it takes to secure what you ship"
        lead="Four practices covering the whole path a risk travels: the code you write, the cloud it runs on, the attacks it will face, and the defence standing behind it."
      >
        <div className="mt-9 flex flex-wrap gap-3">
          <Link href="/book" className="btn btn-primary">
            Book a scoping call <ArrowRight className="h-4 w-4" />
          </Link>
          <Link href="/pricing" className="btn btn-ghost">
            Engagement models
          </Link>
        </div>
      </PageHero>

      <section className="pb-20">
        <div className="container-kd container-wide">
          <ServiceGrid services={services} />
        </div>
      </section>

      <Section className="border-t border-line">
        <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-end">
          <SectionHeading
            eyebrow="Not sure where to start?"
            title="Tell us the problem. We'll pick the service."
            lead="A free 30-minute scoping call with an engineer — you'll leave with a plan and a fixed quote."
          />
          <Link href="/book" className="btn btn-primary shrink-0">
            Book a call <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </Section>
    </>
  );
}
