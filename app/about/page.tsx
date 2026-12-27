import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { Section, SectionHeading } from "@/components/ui/Section";
import JsonLd from "@/components/JsonLd";
import { getPage, getSite, getTeam } from "@/lib/content/loaders";
import { renderMarkdown } from "@/lib/content/markdown";
import { Prose } from "@/components/content/Prose";
import { PartnerCard } from "@/components/home/Partnership";
import { ContactDetails } from "@/components/ui/ContactDetails";
import YouTubePlayer from "@/components/home/YouTubePlayer";
import { parseVideoUrl } from "@/lib/content/markdown";
import { ORG_ID, SITE_URL, breadcrumbLd, buildMetadata } from "@/lib/seo";
import { SocialIcon } from "@/components/ui/Icon";

export const metadata = buildMetadata({
  title: "About Kodesec",
  description: "Kodesec Solutions is a founder-led cybersecurity company working from Dhaka and London — offensive testing, application and cloud security, and defence and response.",
  path: "/about",
});

const values = [
  { title: "Honest findings", text: "We report what we can prove. No inflated severities, no padded reports." },
  { title: "Engineers, not salespeople", text: "The person on your scoping call is the person doing the work." },
  { title: "Teach what we know", text: "The Academy exists because a safer internet needs more people who can find and fix these bugs." },
  { title: "Security by default", text: "Everything we build ships with threat models, least privilege and tests." },
];

export default async function AboutPage() {
  const site = getSite();
  const partners = site.partners;
  const people = getTeam().filter((m) => m.kind === "person");
  const leadership = people.filter((m) => m.leadership);
  const page = getPage("about");
  const { html } = page ? await renderMarkdown(page.body) : { html: "" };
  const video = site.about?.video;
  const linked = video?.url ? parseVideoUrl(video.url) : null;
  const showVideo = !!video && (!!linked || !!video.file);
  return (
    <>
      <JsonLd
        data={[
          breadcrumbLd([{ name: "About", path: "/about" }]),
          ...leadership.map((m) => ({
            "@context": "https://schema.org",
            "@type": "Person",
            "@id": `${SITE_URL}/about#${m.slug}`,
            name: m.name,
            jobTitle: m.role,
            description: m.bio,
            image: `${SITE_URL}${m.image}`,
            knowsAbout: m.expertise,
            worksFor: { "@id": ORG_ID },
            ...(m.links.linkedin ? { sameAs: [m.links.linkedin] } : {}),
          })),
        ]}
      />
      <PageHero
        crumbs={[{ name: "About" }]}
        eyebrow="About"
        title="Security engineered in, not bolted on"
        lead="A founder-led security team working from Dhaka and London. We find what scanners miss, fix it with your engineers, and re-test every fix."
      />

      {showVideo && (
        <Section className="border-t border-line" id="video">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-4">
              <SectionHeading eyebrow="Watch" title={video.title} lead={video.caption} />
            </div>
            <div className="lg:col-span-8">
              <YouTubePlayer
                id={linked?.id ?? null}
                provider={linked?.provider}
                title={video.title}
                fallbackVideo={video.file}
                fallbackPoster={video.poster}
              />
            </div>
          </div>
        </Section>
      )}

      {html && (
        <Section className="border-t border-line" id="who-we-are">
          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-6">
              <SectionHeading eyebrow="Who we are" title="What we do" />
              <Prose html={html} className="mt-6" />
            </div>
            <div data-reveal className="lg:col-span-6">
              <figure className="overflow-hidden rounded-panel border border-line-2">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/assets/careers/team-dhaka-office.webp"
                  alt="The Kodesec team in the Dhaka office"
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover"
                />
              </figure>
              <p className="mt-3 font-mono text-eyebrow uppercase tracking-[0.14em] text-fg-3">The team · Dhaka</p>
            </div>
          </div>
        </Section>
      )}

      {leadership.length > 0 && (
        <Section className="border-t border-line" id="leadership">
          <SectionHeading
            eyebrow="Leadership"
            title="Who runs Kodesec"
            lead="Founder-led means the people who scope your engagement are the people who do the work and sign the report."
          />
          <div className="mt-12 grid gap-5 md:grid-cols-2">
            {leadership.map((m, i) => (
              <article
                key={m.slug}
                data-reveal
                className="kd-lead group relative overflow-hidden rounded-3xl border border-line bg-bg-2 p-7 md:p-8"
              >
                <span aria-hidden="true" className="absolute -right-16 -top-16 h-44 w-44 rounded-full bg-brand/10 blur-3xl" />

                <div className="relative flex items-start justify-between gap-4">
                  <div className="relative shrink-0">
                    <div className="overflow-hidden rounded-2xl border border-line-2">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={m.image}
                        alt={m.name}
                        loading="lazy"
                        decoding="async"
                        className="kd-lead-photo h-28 w-28 object-cover"
                      />
                    </div>
                    <span className="absolute -bottom-2 -right-2 flex h-7 items-center rounded-full border border-line-2 bg-bg px-2.5 font-mono text-eyebrow text-brand">
                      0{i + 1}
                    </span>
                  </div>
                  {m.links.linkedin && (
                    <a
                      href={m.links.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${m.name} on LinkedIn`}
                      className="btn btn-icon shrink-0 opacity-70 transition-opacity hover:opacity-100"
                    >
                      <SocialIcon name="linkedin" className="h-4 w-4" />
                    </a>
                  )}
                </div>

                <h3 className="relative mt-6 text-2xl font-semibold leading-tight text-fg">{m.name}</h3>
                <p className="relative mt-1.5 font-mono text-eyebrow uppercase tracking-[0.16em] text-brand">{m.role}</p>
                <p className="relative mt-4 text-sm leading-relaxed text-fg-2">{m.bio}</p>

                {m.expertise.length > 0 && (
                  <ul className="relative mt-6 flex flex-wrap gap-1.5 border-t border-line pt-5">
                    {m.expertise.map((e) => (
                      <li key={e} className="chip">
                        {e}
                      </li>
                    ))}
                  </ul>
                )}
              </article>
            ))}
          </div>
        </Section>
      )}

      {partners.length > 0 && (
        <Section className="border-t border-line" id="partners">
          <SectionHeading eyebrow="Partners" title="Who we build with" lead="We collaborate with teams whose work we trust — and who trust us with the security of theirs." />
          <div className="mt-12 grid max-w-4xl gap-6">
            {partners.map((p) => (
              <PartnerCard key={p.url} partner={p} />
            ))}
          </div>
        </Section>
      )}

      <Section className="border-t border-line" id="office">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-5">
            <SectionHeading eyebrow="Office" title="Visit or call us" lead="Our registered office is in London. We work with teams across the UK, Bangladesh and worldwide." />
          </div>
          <div className="card p-7 md:p-8 lg:col-span-7">
            <ContactDetails site={site} className="text-base [&_svg]:h-5 [&_svg]:w-5" />
            <div className="mt-7 flex flex-wrap gap-3 border-t border-line pt-6">
              <Link href="/book" className="btn btn-sm btn-primary">
                Book a call <ArrowRight className="h-3.5 w-3.5" />
              </Link>
              <Link href="/contact" className="btn btn-sm btn-ghost">
                Send a message
              </Link>
            </div>
          </div>
        </div>
      </Section>

      <Section className="border-t border-line">
        <SectionHeading eyebrow="How we work" title="What we believe" />
        <div className="mt-12 grid gap-4 md:grid-cols-2">
          {values.map((v, i) => (
            <div key={v.title} className="card p-7">
              <span className="font-mono text-xs text-fg-3">0{i + 1}</span>
              <h3 className="mt-4 text-lg font-semibold text-fg">{v.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-fg-2">{v.text}</p>
            </div>
          ))}
        </div>
        <div className="mt-14 flex flex-wrap gap-3">
          <Link href="/book" className="btn btn-primary">
            Book a call <ArrowRight className="h-4 w-4" />
          </Link>
          <Link href="/academy" className="btn btn-ghost">
            Visit the Academy
          </Link>
        </div>
      </Section>
    </>
  );
}
