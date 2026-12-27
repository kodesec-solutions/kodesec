import { Icon } from "@/components/ui/Icon";
import { StackLogo } from "@/components/ui/StackLogo";
import { ACCENT, type Accent } from "./accent";
import type { ServiceFlow as Flow } from "@/lib/content/schemas";
import { cn } from "@/lib/utils";

/**
 * The chain the service runs along, drawn as connected stages: a travelling rail behind the cards,
 * each stage carrying the tools that actually live there and the step Kodesec performs on it.
 * `highlight` marks the stage a sub-service page acts on.
 */
export function ServiceFlow({ flow, accent, highlight }: { flow: Flow; accent: Accent; highlight?: string }) {
  const a = ACCENT[accent];
  return (
    <div className="kd-flow relative mt-10">
      <span aria-hidden="true" className="kd-flow-rail" />
      <ol className="relative grid gap-4 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
        {flow.stages.map((stage, i) => {
          const on = highlight === stage.label;
          return (
            <li
              key={stage.label}
              data-reveal
              className={cn(
                "flex flex-col rounded-2xl border bg-bg-2 p-5 transition-colors",
                on ? cn(a.border, a.tint) : "border-line",
              )}
            >
              <div className="flex items-center justify-between">
                <span className={cn("flex h-8 w-8 items-center justify-center rounded-lg", a.head)}>
                  <Icon name={stage.icon} className="h-4 w-4" />
                </span>
                <span className="font-mono text-eyebrow text-fg-3">{String(i + 1).padStart(2, "0")}</span>
              </div>
              <h3 className="mt-4 text-sm font-semibold text-fg">{stage.label}</h3>
              <p className="mt-1.5 text-caption leading-relaxed text-fg-3">{stage.detail}</p>

              {stage.logos.length > 0 && (
                <ul className="mt-4 flex flex-wrap items-center gap-2">
                  {stage.logos.map((name) => (
                    <li
                      key={name}
                      title={name}
                      className="flex h-8 w-8 items-center justify-center rounded-lg border border-line bg-surface"
                    >
                      <StackLogo name={name} className="h-4 w-4" />
                    </li>
                  ))}
                </ul>
              )}

              {stage.kodesec && (
                <p className="mt-auto flex items-start gap-2 pt-5 text-caption leading-relaxed text-fg-2">
                  <span className={cn("mt-1 h-1.5 w-1.5 shrink-0 rounded-full", a.text, "bg-current")} />
                  <span>
                    <span className="font-medium text-fg">Kodesec: </span>
                    {stage.kodesec}
                  </span>
                </p>
              )}
            </li>
          );
        })}
      </ol>
    </div>
  );
}
