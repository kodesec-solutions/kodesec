import Link from "next/link";
import { ArrowRight, Check, Mail } from "lucide-react";
import { Horizon } from "@/components/effects/Horizon";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Section, SectionHeading } from "@/components/ui/Section";
import { Faq } from "@/components/ui/Faq";
import { Icon } from "@/components/ui/Icon";
import { ServiceMedia } from "@/components/services/ServiceMedia";
import { ACCENT, type Accent } from "@/components/services/accent";
import ApplyForm from "@/components/careers/ApplyForm";
import JsonLd from "@/components/JsonLd";
import { getCareers, getServices, getTeam } from "@/lib/content/loaders";
import { breadcrumbLd, buildMetadata, faqLd } from "@/lib/seo";
import { cn } from "@/lib/utils";

export const metadata = buildMetadata({
  title: "Careers at Kodesec",
  description:
    "No open roles right now — but here is what we look for in a security engineer, the work we expect to hire for next, and a form that puts your CV in the founders' inbox.",
  path: "/careers",
});

/** Future roles are tagged with the practice they belong to, so they carry that practice's colour. */
const FOCUS_ACCENT: Record<string, Accent> = {
  "Offensive Security": "emerald",
  "Application Security": "violet",
  "Cloud Security": "sky",
  "Defence & Response": "amber",
};

export default function CareersPage() {
  const c = getCareers();
  const services = getServices();
  const headcount = getTeam().filter((m) => m.kind === "person").length;

  return (
    <>
      <JsonLd data={[breadcrumbLd([{ name: "Careers", path: "/careers" }]), faqLd(c.faq)]} />

      {/* ------------------------------------------------ hero, over a photo of the team */}
      <section
        data-theme="dark"
        className="relative isolate flex min-h-[34rem] items-end overflow-hidden bg-bg pb-16 pt-32 md:min-h-[40rem] md:items-center md:pb-24 md:pt-40"
      >
        <div aria-hidden="true" className="absolute inset-0 -z-10">
          {/* contained from md up, so the whole room — and everyone in it — stays in frame */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={c.photo.image}
            alt=""
            className="kd-hero-photo absolute inset-y-0 right-0 h-full w-full object-cover object-center opacity-80 grayscale-[0.2] md:w-[62%] md:object-contain md:object-right"
          />
          {/* dark enough to read the headline over, light enough to see who is in the room */}
          <div className="absolute inset-0 bg-bg/45 md:hidden" />
          <div className="absolute inset-0 hidden bg-gradient-to-r from-bg via-bg/70 to-transparent md:block" />
          <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-bg to-transparent" />
        </div>
        <div className="container-kd relative">
          <Breadcrumbs items={[{ name: "Home", path: "/" }, { name: "Careers" }]} />
          <p className="mt-8 flex items-center gap-2.5">
            <span className={cn("flex h-2.5 w-2.5 rounded-full", c.hiring.open ? "bg-brand" : "bg-warn")} />
            <span className="font-mono text-eyebrow uppercase tracking-[0.16em] text-fg-3">
              {c.hiring.open ? `${c.openRoles.length} open roles` : "No open roles today"}
            </span>
          </p>
          <h1 className="mt-5 max-w-3xl text-4xl font-semibold leading-[1.05] text-fg sm:text-5xl md:text-6xl">{c.intro.title}</h1>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-fg-2 md:text-lg">{c.intro.lead}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="#apply" className="btn btn-primary">
              Send your CV <ArrowRight className="h-4 w-4" />
            </Link>
            <a href={`mailto:${c.email}`} className="btn btn-ghost">
              <Mail className="h-4 w-4" /> {c.email}
            </a>
          </div>
          <dl className="mt-12 grid max-w-xl grid-cols-3 gap-px overflow-hidden rounded-2xl border border-line bg-line">
            {[
              ["Engineers", String(headcount)],
              ["Practices", String(services.length)],
              ["Based in", "Dhaka & London"],
            ].map(([k, v]) => (
              <div key={k} className="bg-bg-2/80 p-4 backdrop-blur-sm">
                <dt className="font-mono text-eyebrow uppercase tracking-[0.14em] text-fg-3">{k}</dt>
                <dd className="mt-1.5 text-lg font-semibold text-fg sm:text-xl">{v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* ------------------------------------------------ apply, first thing on the page */}
      <Section id="apply" className="scroll-mt-24 border-t border-line">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHeading
              eyebrow="Apply"
              title="Send it straight to the founders"
              lead={
                c.attachments
                  ? "Attach your CV or paste a link to your work. It arrives as an email in our inbox — no portal, no account, no screening tool in between."
                  : "Send us a link to your CV and your work. It arrives as an email in our inbox — no portal, no account, no screening tool in between."
              }
            />
            <ul className="mt-8 space-y-3">
              {[
                "Read by a founder, not a filter",
                c.attachments ? "Your CV is attached to the email" : "One link to your CV is all we need",
                "Speculative applications are kept and revisited",
              ].map((p) => (
                <li key={p} className="flex items-center gap-3 text-sm text-fg-2">
                  <Check className="h-4 w-4 shrink-0 text-brand" /> {p}
                </li>
              ))}
            </ul>
            <div className="mt-8 overflow-hidden rounded-2xl border border-line-2">
              <ServiceMedia src={c.media} alt="Kodesec careers terminal" />
            </div>
          </div>
          <div className="lg:col-span-7">
            <ApplyForm email={c.email} options={c.applyOptions} attachments={c.attachments} />
          </div>
        </div>
      </Section>

      {/* ------------------------------------------------ hiring state, stated plainly */}
      <Section className="border-t border-line">
        {c.hiring.open && c.openRoles.length > 0 ? (
          <>
            <SectionHeading eyebrow="Open roles" title="Roles we are hiring for now" />
            <ul className="mt-10 overflow-hidden rounded-2xl border border-line">
              {c.openRoles.map((role, i) => (
                <li key={role.title} className={i > 0 ? "border-t border-line" : ""}>
                  <div className="grid gap-4 p-6 md:grid-cols-12 md:items-center md:p-7">
                    <div className="md:col-span-4">
                      <h3 className="text-lg font-semibold text-fg">{role.title}</h3>
                      <p className="mt-1 font-mono text-eyebrow uppercase tracking-[0.14em] text-fg-3">
                        {role.location} · {role.type}
                      </p>
                    </div>
                    <p className="text-sm leading-relaxed text-fg-2 md:col-span-6">{role.summary}</p>
                    <Link href="#apply" className="btn btn-ghost btn-sm md:col-span-2">
                      Apply <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </li>
              ))}
            </ul>
          </>
        ) : (
          <div className="card flex flex-col gap-6 p-8 md:flex-row md:items-center md:justify-between md:p-10">
            <div className="max-w-2xl">
              <p className="flex items-center gap-2 font-mono text-eyebrow uppercase tracking-[0.14em] text-fg-3">
                <span className="h-2 w-2 rounded-full bg-warn" /> Not hiring today
              </p>
              <p className="mt-4 text-base leading-relaxed text-fg md:text-lg">{c.hiring.note}</p>
            </div>
            <Link href="#apply" className="btn btn-brand shrink-0">
              Introduce yourself <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        )}
      </Section>

      {/* ------------------------------------------------ office and team photos */}
      {c.gallery.length > 0 && (
        <Section className="border-t border-line">
          <SectionHeading eyebrow="The place" title="Where the work happens" />
          <div className="mt-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {c.gallery.map((shot, i) => (
              <figure
                key={shot.image}
                data-reveal
                className={cn("group relative overflow-hidden rounded-2xl border border-line", i === 0 && "sm:col-span-2 lg:row-span-2")}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={shot.image}
                  alt={shot.alt}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
                {shot.caption && (
                  <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-bg/90 to-transparent p-4 text-caption text-fg">
                    {shot.caption}
                  </figcaption>
                )}
              </figure>
            ))}
          </div>
        </Section>
      )}

      {/* ------------------------------------------------ what we look for */}
      <Section className="border-t border-line">
        <SectionHeading
          eyebrow="What we look for"
          title="The engineer we keep trying to hire"
          lead="Independent of the role, these are the traits that decide whether someone works out here."
        />
        <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {c.lookFor.map((item, i) => (
            <div key={item.title} data-reveal className="card flex flex-col p-6">
              <span className="font-mono text-eyebrow text-brand">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="mt-4 font-semibold leading-snug text-fg">{item.title}</h3>
              <p className="mt-2.5 text-sm leading-relaxed text-fg-2">{item.description}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* ------------------------------------------------ roles we expect to open */}
      <Section className="border-t border-line">
        <SectionHeading
          eyebrow="Where we are heading"
          title="The work we expect to hire for"
          lead="Not vacancies — the shape of the team as our practices grow. If one of these is the job you already do, write now rather than waiting for a posting."
        />
        <div className="mt-12 grid gap-4 md:grid-cols-2">
          {c.futureRoles.map((role) => {
            const a = ACCENT[FOCUS_ACCENT[role.focus] ?? "emerald"];
            return (
              <div key={role.title} data-reveal className={cn("card flex flex-col p-6 transition-colors hover:border-line-2 md:p-7")}>
                <div className="flex items-center justify-between gap-4">
                  <span className="flex items-center gap-3">
                    <span className={cn("flex h-10 w-10 shrink-0 items-center justify-center rounded-xl", a.head)}>
                      <Icon name={role.icon} className="h-5 w-5" />
                    </span>
                    <span className="text-lg font-semibold leading-snug text-fg">{role.title}</span>
                  </span>
                  <span className={cn("chip shrink-0", a.text)}>{role.focus}</span>
                </div>
                <p className="mt-4 text-sm leading-relaxed text-fg-2">{role.description}</p>
                <ul className="mt-5 space-y-2 border-t border-line pt-4">
                  {role.signals.map((sig) => (
                    <li key={sig} className="flex items-center gap-2.5 text-caption text-fg-3">
                      <Check className={cn("h-3.5 w-3.5 shrink-0", a.text)} />
                      {sig}
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </Section>

      {/* ------------------------------------------------ FAQ */}
      <Section className="border-t border-line">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionHeading eyebrow="FAQ" title="Questions, answered" />
          </div>
          <div className="lg:col-span-8">
            <Faq items={c.faq} />
          </div>
        </div>
      </Section>

      <section className="relative isolate overflow-hidden border-t border-line pb-40 pt-24 md:pb-52">
        <div className="container-kd relative z-10 text-center">
          <h2 className="mx-auto max-w-2xl text-4xl font-semibold leading-tight md:text-5xl">
            <span className="text-gradient">Tell us what you have broken</span>
          </h2>
          <p className="mx-auto mt-5 max-w-lg text-fg-2">
            One form, one link to something you are proud of. That beats any CV template.
          </p>
          <Link href="#apply" className="btn btn-primary mt-9">
            Apply now <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
        <Horizon />
      </section>
    </>
  );
}
