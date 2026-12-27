import { Section } from "@/components/ui/Section";
import { ACCENT, type Accent } from "./accent";
import { cn } from "@/lib/utils";

/**
 * The question-and-answer pair search and answer engines quote: one H2 question, one 40-60 word
 * reply in plain language. Mirrored into FAQPage JSON-LD by the page that renders it.
 */
export function AnswerBlock({ question, answer, accent }: { question: string; answer: string; accent: Accent }) {
  const a = ACCENT[accent];
  return (
    <Section className="border-t border-line">
      <div className="grid gap-10 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <h2 className="text-2xl font-semibold leading-tight text-fg md:text-3xl">{question}</h2>
        </div>
        <div className="lg:col-span-7">
          <p className={cn("rounded-2xl border p-6 text-base leading-relaxed text-fg md:text-lg", a.border, a.tint)}>{answer}</p>
        </div>
      </div>
    </Section>
  );
}
