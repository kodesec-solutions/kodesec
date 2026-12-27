import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Horizon } from "@/components/effects/Horizon";
import { PageHero } from "@/components/ui/PageHero";
import { Section, SectionHeading } from "@/components/ui/Section";
import { Icon } from "@/components/ui/Icon";
import { ServiceMedia } from "@/components/services/ServiceMedia";
import { ACCENT } from "@/components/services/accent";
import JsonLd from "@/components/JsonLd";
import { getServices, getSolutions } from "@/lib/content/loaders";
import { SITE_URL, breadcrumbLd, buildMetadata, faqLd } from "@/lib/seo";
import { cn } from "@/lib/utils";

export const metadata = buildMetadata({
  title: "Security Solutions by Industry & Situation",
  description:
    "Security built around your context — fintech, health tech, SaaS, e-commerce and logistics, or a launch, an audit, a security questionnaire, a breach or an AI feature.",
  path: "/solutions",
});

export default function SolutionsPage() {
  const solutions = getSolutions();
  const services = getServices();
  const industries = solutions.filter((s) => s.kind === "industry");
  const situations = solutions.filter((s) => s.kind === "situation");

  return (
    <>
      <JsonLd
        data={[
          breadcrumbLd([{ name: "Solutions", path: "/solutions" }]),
          {
            "@context": "https://schema.org",
            "@type": "ItemList",
            name: "Kodesec security solutions",
            itemListElement: solutions.map((s, i) => ({
              "@type": "ListItem",
              position: i + 1,
              name: s.heading,
              url: `${SITE_URL}/solutions/${s.slug}`,
            })),
          },
          faqLd(solutions.map((s) => ({ question: s.question, answer: s.answer }))),
        ]}
      />

      <PageHero
        crumbs={[{ name: "Solutions" }]}
        eyebrow={`${industries.length} industries · ${situations.length} situations`}
        title="Security that starts from your context"
        lead="The four practices describe what we do. These pages describe when you need it — by the sector you operate in, or by the deadline sitting in front of you."
      >
        <div className="mt-9 flex flex-wrap gap-3">
          <Link href="/book" className="btn btn-primary">
            Book a scoping call <ArrowRight className="h-4 w-4" />
          </Link>
          <Link href="/services" className="btn btn-ghost">
            Browse services instead
          </Link>
        </div>
      </PageHero>

      {/* ------------------------------------------------ by industry */}
      <Section id="industries" className="scroll-mt-24 border-t border-line">
        <SectionHeading
          eyebrow="By industry"
          title="What your sector actually gets attacked for"
          lead="The same vulnerability class matters differently depending on what your system does. Each page covers the pressures, the failures we find and the testing that fits."
        />
        <div className="mt-12 grid gap-4 md:grid-cols-2">
          {industries.map((s, i) => {
            const a = ACCENT[s.accent];
            const wide = i === 0;
            return (
              <Link
                key={s.slug}
                href={`/solutions/${s.slug}`}
                data-reveal
                className={cn(
                  "group relative overflow-hidden rounded-2xl border border-line bg-bg-2 transition-colors hover:border-line-2",
                  wide && "md:col-span-2",
                )}
              >
                <div className={cn(wide && "md:grid md:grid-cols-2 md:items-center md:gap-8")}>
                  <div className={cn("p-6 md:p-7", wide && "md:order-2 md:p-9")}>
                    <span className="flex items-center gap-2.5">
                      <span className={cn("flex h-9 w-9 items-center justify-center rounded-xl", a.head)}>
                        <Icon name={s.icon} className="h-4 w-4" />
                      </span>
                      <span className="font-mono text-eyebrow uppercase tracking-[0.14em] text-fg-3">{s.eyebrow}</span>
                    </span>
                    <h3 className={cn("mt-5 font-semibold leading-snug text-fg", wide ? "text-2xl md:text-3xl" : "text-lg")}>{s.title}</h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-fg-2">{s.tagline}</p>
                    <p className="mt-5 flex items-center gap-2 border-t border-line pt-4 text-caption text-fg-3">
                      <span className={cn("h-1.5 w-1.5 shrink-0 rounded-full", a.text, "bg-current")} />
                      {s.question}
                    </p>
                    <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-fg-2 transition-colors group-hover:text-fg">
                      Read the page
                      <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    </span>
                  </div>
                  <div className={cn("px-6 pb-6 md:px-7 md:pb-7", wide && "md:order-1 md:py-9 md:pl-9 md:pr-0")}>
                    <div className={cn("overflow-hidden rounded-xl border border-line-2", a.tint)}>
                      <ServiceMedia src={s.media} alt={s.heading} />
                    </div>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </Section>

      {/* ------------------------------------------------ by situation */}
      <Section id="situations" className="scroll-mt-24 border-t border-line">
        <SectionHeading
          eyebrow="By situation"
          title="What you need right now"
          lead="Most engagements start with an event rather than a budget line — a launch date, an audit window, a questionnaire blocking a deal, or an incident that already happened."
        />
        <ol className="mt-12 overflow-hidden rounded-2xl border border-line">
          {situations.map((s, i) => {
            const a = ACCENT[s.accent];
            return (
              <li key={s.slug} className={cn(i > 0 && "border-t border-line")}>
                <Link href={`/solutions/${s.slug}`} data-reveal className="group grid items-center gap-5 p-6 transition-colors hover:bg-tint/[0.03] md:grid-cols-12 md:p-7">
                  <div className="flex items-center gap-4 md:col-span-4">
                    <span className={cn("flex h-11 w-11 shrink-0 items-center justify-center rounded-xl", a.head)}>
                      <Icon name={s.icon} className="h-5 w-5" />
                    </span>
                    <span>
                      <span className="block font-mono text-eyebrow uppercase tracking-[0.14em] text-fg-3">{s.eyebrow}</span>
                      <span className="mt-1 block text-lg font-semibold leading-snug text-fg">{s.title}</span>
                    </span>
                  </div>
                  <p className="text-sm leading-relaxed text-fg-2 md:col-span-4">{s.tagline}</p>
                  <p className="flex items-center gap-2 text-caption leading-relaxed text-fg-3 md:col-span-3">
                    <span className={cn("h-1.5 w-1.5 shrink-0 rounded-full", a.text, "bg-current")} />
                    {s.question}
                  </p>
                  <span className="flex md:col-span-1 md:justify-end">
                    <ArrowUpRight className="h-5 w-5 text-fg-3 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </span>
                </Link>
              </li>
            );
          })}
        </ol>
      </Section>

      {/* ------------------------------------------------ what every solution is built from */}
      <Section className="border-t border-line">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-5">
            <SectionHeading eyebrow="Underneath" title="Every solution is the same four practices, scoped differently" />
            <p className="mt-5 text-base leading-relaxed text-fg-2">
              A fintech pentest and a pre-launch review draw on the same engineers and the same methods. The solution pages exist so you
              do not have to work out which services your situation needs.
            </p>
            <Link href="/services" className="btn btn-ghost mt-7">
              See the practices <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="grid gap-3 sm:grid-cols-2 lg:col-span-7">
            {services.map((s) => {
              const a = ACCENT[s.accent];
              return (
                <Link key={s.slug} href={`/services/${s.slug}`} className="group card flex items-center gap-4 p-5 hover:border-line-2">
                  <span className={cn("flex h-10 w-10 shrink-0 items-center justify-center rounded-xl", a.head)}>
                    <Icon name={s.icon} className="h-5 w-5" />
                  </span>
                  <span>
                    <span className="block font-semibold leading-snug text-fg">{s.title}</span>
                    <span className="mt-0.5 block text-caption text-fg-3">{s.subservices.length} services</span>
                  </span>
                  <ArrowUpRight className="ml-auto h-4 w-4 shrink-0 text-fg-3 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </Link>
              );
            })}
          </div>
        </div>
      </Section>

      <section className="relative isolate overflow-hidden border-t border-line pb-40 pt-24 md:pb-52">
        <div className="container-kd relative z-10 text-center">
          <h2 className="mx-auto max-w-2xl text-4xl font-semibold leading-tight md:text-5xl">
            <span className="text-gradient">Not sure which one you are?</span>
          </h2>
          <p className="mx-auto mt-5 max-w-lg text-fg-2">
            Tell us what is driving the deadline. A free 30-minute call with an engineer, and a fixed quote within 48 hours.
          </p>
          <Link href="/book" className="btn btn-primary mt-9">
            Book a call <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
        <Horizon />
      </section>
    </>
  );
}
