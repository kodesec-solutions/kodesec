import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, ArrowUpRight, Check, CircleAlert } from "lucide-react";
import { Horizon } from "@/components/effects/Horizon";
import { AuroraBars } from "@/components/effects/AuroraBars";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Section, SectionHeading } from "@/components/ui/Section";
import { Faq } from "@/components/ui/Faq";
import { Icon } from "@/components/ui/Icon";
import { Prose } from "@/components/content/Prose";
import { ServiceMedia } from "@/components/services/ServiceMedia";
import { ACCENT, type Accent } from "@/components/services/accent";
import JsonLd from "@/components/JsonLd";
import { getService, getSolution, getSolutions, getSubService } from "@/lib/content/loaders";
import { renderMarkdown } from "@/lib/content/markdown";
import { ORG_ID, SITE_URL, breadcrumbLd, buildMetadata, faqLd } from "@/lib/seo";
import { cn } from "@/lib/utils";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return getSolutions().map((s) => ({ slug: s.slug }));
}
export const dynamicParams = false;

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const s = getSolution(slug);
  if (!s) return {};
  return buildMetadata({ title: s.seo.title, description: s.seo.description, path: `/solutions/${s.slug}` });
}

type LinkedService = { path: string; title: string; summary: string; icon: string; accent: Accent };

/** Resolves "/services/<pillar>/<sub>" or "/services/<pillar>" to its title and summary. */
function linkedService(path: string): LinkedService | null {
  const [, , pillar, sub] = path.split("/");
  if (sub) {
    const found = getSubService(pillar, sub);
    return found ? { path, title: found.sub.title, summary: found.sub.summary, icon: found.sub.icon, accent: found.service.accent } : null;
  }
  const service = getService(pillar);
  return service ? { path, title: service.title, summary: service.summary, icon: service.icon, accent: service.accent } : null;
}

export default async function SolutionPage({ params }: Props) {
  const { slug } = await params;
  const s = getSolution(slug);
  if (!s) notFound();
  const a = ACCENT[s.accent];
  const { html } = await renderMarkdown(s.body);
  const services = s.services.map(linkedService).filter((x): x is LinkedService => x !== null);
  const path = `/solutions/${s.slug}`;
  const siblings = getSolutions().filter((x) => x.kind === s.kind && x.slug !== s.slug);

  return (
    <>
      <JsonLd
        data={[
          breadcrumbLd([{ name: "Solutions", path: "/solutions" }, { name: s.title, path }]),
          {
            "@context": "https://schema.org",
            "@type": "Service",
            "@id": `${SITE_URL}${path}#service`,
            name: s.heading,
            description: s.answer,
            serviceType: s.title,
            provider: { "@id": ORG_ID },
            areaServed: ["GB", "BD", "Worldwide"],
            url: `${SITE_URL}${path}`,
            hasOfferCatalog: {
              "@type": "OfferCatalog",
              name: `${s.title} security`,
              itemListElement: services.map((x) => ({
                "@type": "Offer",
                itemOffered: { "@type": "Service", name: x.title, url: `${SITE_URL}${x.path}` },
              })),
            },
          },
          faqLd([{ question: s.question, answer: s.answer }, ...s.faq]),
        ]}
      />

      {/* ------------------------------------------------ hero */}
      <section data-theme="dark" className="relative isolate overflow-hidden bg-bg pb-16 pt-32 md:pb-24 md:pt-40">
        <AuroraBars intensity="soft" />
        <div className="container-kd relative grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <Breadcrumbs items={[{ name: "Home", path: "/" }, { name: "Solutions", path: "/solutions" }, { name: s.title }]} />
            <p className="mt-8 flex items-center gap-2 text-base font-semibold text-fg">
              <span className={cn("flex h-8 w-8 items-center justify-center rounded-lg", a.head)}>
                <Icon name={s.icon} className="h-4 w-4" />
              </span>
              {s.eyebrow}
            </p>
            <h1 className="mt-5 text-4xl font-semibold leading-[1.05] text-fg sm:text-5xl">{s.heading}</h1>
            <p className="mt-6 text-base leading-relaxed text-fg-2 md:text-lg">{s.summary}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href={`/book?solution=${s.slug}`} className="btn btn-primary">
                Book a scoping call <ArrowRight className="h-4 w-4" />
              </Link>
              <Link href="/services" className="btn btn-ghost">
                See all services
              </Link>
            </div>
          </div>
          <div className="lg:col-span-6">
            <div className={cn("rounded-panel border border-line-2 p-1.5", a.glow)}>
              <ServiceMedia src={s.media} alt={s.heading} priority />
            </div>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------ the quotable answer */}
      <Section className="border-t border-line">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h2 className="text-2xl font-semibold leading-tight text-fg md:text-3xl">{s.question}</h2>
          </div>
          <div className="lg:col-span-7">
            <p className={cn("rounded-2xl border p-6 text-base leading-relaxed text-fg md:text-lg", a.border, a.tint)}>{s.answer}</p>
          </div>
        </div>
      </Section>

      {/* ------------------------------------------------ what makes this context different */}
      <Section className="border-t border-line">
        <SectionHeading eyebrow="Context" title="Why security is different here" />
        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {s.pressures.map((p, i) => (
            <div key={p.title} data-reveal className="card flex flex-col p-6">
              <span className={cn("font-mono text-eyebrow", a.text)}>{String(i + 1).padStart(2, "0")}</span>
              <h3 className="mt-4 font-semibold leading-snug text-fg">{p.title}</h3>
              <p className="mt-2.5 text-sm leading-relaxed text-fg-2">{p.description}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* ------------------------------------------------ risks + checks, as one paired panel */}
      <Section className="border-t border-line">
        <SectionHeading
          eyebrow="Findings and response"
          title="What goes wrong here, and what we do about it"
          lead="The left column is what we keep finding in this context. The right column is the engagement that answers it."
        />
        <div className="mt-10 grid gap-px overflow-hidden rounded-2xl border border-line bg-line lg:grid-cols-2">
          <div className="bg-bg-2 p-6 md:p-8">
            <p className="flex items-center gap-2 font-mono text-eyebrow uppercase tracking-[0.14em] text-fg-3">
              <CircleAlert className="h-3.5 w-3.5 text-danger" /> What goes wrong
            </p>
            <ul className="mt-6 space-y-4">
              {s.risks.map((r) => (
                <li key={r} data-reveal className="flex gap-3 border-b border-line pb-4 last:border-0 last:pb-0">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-danger" />
                  <span className="text-body-sm leading-relaxed text-fg-2">{r}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className={cn("p-6 md:p-8", a.tint)}>
            <p className="flex items-center gap-2 font-mono text-eyebrow uppercase tracking-[0.14em] text-fg-3">
              <Check className={cn("h-3.5 w-3.5", a.text)} /> What an engagement covers
            </p>
            <ul className="mt-6 space-y-4">
              {s.checks.map((c) => (
                <li key={c} data-reveal className="flex gap-3 border-b border-line pb-4 last:border-0 last:pb-0">
                  <Check className={cn("mt-0.5 h-4 w-4 shrink-0", a.text)} />
                  <span className="text-body-sm leading-relaxed text-fg">{c}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      {/* ------------------------------------------------ the services behind it */}
      <Section className="border-t border-line">
        <SectionHeading
          eyebrow="Services involved"
          title="What this is built from"
          lead="Every solution is assembled from the same four practices — scoped to the parts your situation actually needs."
        />
        <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {services.map((x) => {
            const sa = ACCENT[x.accent];
            return (
              <Link key={x.path} href={x.path} data-reveal className="group card flex flex-col p-6 hover:border-line-2">
                <div className="flex items-center justify-between">
                  <span className={cn("flex h-9 w-9 items-center justify-center rounded-lg", sa.head)}>
                    <Icon name={x.icon} className="h-4 w-4" />
                  </span>
                  <ArrowUpRight className="h-4 w-4 text-fg-3 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </div>
                <h3 className="mt-4 font-semibold leading-snug text-fg">{x.title}</h3>
                <p className="mt-2 text-caption leading-relaxed text-fg-2">{x.summary}</p>
              </Link>
            );
          })}
        </div>
      </Section>

      {/* ------------------------------------------------ how we see it */}
      <Section className="border-t border-line">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionHeading eyebrow="How we see it" title="Our view" />
          </div>
          <div className="lg:col-span-8">
            <Prose html={html} className="text-lg" />
          </div>
        </div>
      </Section>

      {/* ------------------------------------------------ FAQ */}
      <Section className="border-t border-line">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionHeading eyebrow="FAQ" title="Questions, answered" />
          </div>
          <div className="lg:col-span-8">
            <Faq items={s.faq} />
          </div>
        </div>
      </Section>

      {/* ------------------------------------------------ sibling solutions */}
      {siblings.length > 0 && (
        <Section className="border-t border-line">
          <SectionHeading eyebrow="Related" title={s.kind === "industry" ? "Other industries" : "Other situations"} />
          <ul className="mt-8 flex flex-wrap gap-2">
            {siblings.map((x) => (
              <li key={x.slug}>
                <Link href={`/solutions/${x.slug}`} className="chip transition-colors hover:text-fg">
                  {x.title}
                </Link>
              </li>
            ))}
          </ul>
        </Section>
      )}

      <section className="relative isolate overflow-hidden border-t border-line pb-40 pt-24 md:pb-52">
        <div className="container-kd relative z-10 text-center">
          <h2 className="mx-auto max-w-2xl text-4xl font-semibold leading-tight md:text-5xl">
            <span className="text-gradient">{s.tagline}</span>
          </h2>
          <p className="mx-auto mt-5 max-w-lg text-fg-2">A free 30-minute scoping call with an engineer. Fixed quote within 48 hours.</p>
          <Link href={`/book?solution=${s.slug}`} className="btn btn-primary mt-9">
            Book a call <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
        <Horizon />
      </section>
    </>
  );
}
