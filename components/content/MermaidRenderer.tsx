"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

/**
 * Draws every `pre.kd-mermaid` (from ```mermaid fences in Markdown) as an SVG.
 * Mermaid is loaded on demand, only on pages that contain a diagram, and is bundled with the site
 * (no third-party script, so no CSP change). Colours come from the active theme tokens and the
 * diagrams redraw when the theme changes. securityLevel "strict" keeps diagram text from injecting HTML.
 */
export default function MermaidRenderer() {
  const pathname = usePathname();

  useEffect(() => {
    let cancelled = false;

    const run = async () => {
      const blocks = Array.from(document.querySelectorAll<HTMLElement>("pre.kd-mermaid"));
      if (!blocks.length) return;
      for (const el of blocks) if (!el.dataset.source) el.dataset.source = el.textContent ?? "";

      const { default: mermaid } = await import("mermaid");
      if (cancelled) return;

      const css = getComputedStyle(document.documentElement);
      const v = (name: string, fallback: string) => css.getPropertyValue(name).trim() || fallback;
      const dark = document.documentElement.getAttribute("data-theme") !== "light";
      const fg = v("--color-fg", "#f1f5f2");
      const surface = v("--color-surface", "#0b1210");
      const line = v("--color-line-2", "#444");
      const brand = v("--color-brand", "#2ecc71");

      mermaid.initialize({
        startOnLoad: false,
        securityLevel: "strict",
        theme: "base",
        fontFamily: "var(--font-geist-sans), system-ui, sans-serif",
        themeVariables: {
          darkMode: dark,
          background: "transparent",
          primaryColor: surface,
          primaryTextColor: fg,
          primaryBorderColor: brand,
          secondaryColor: surface,
          tertiaryColor: surface,
          lineColor: v("--color-fg-3", "#85918b"),
          textColor: fg,
          noteBkgColor: surface,
          noteTextColor: fg,
          noteBorderColor: line,
          actorBkg: surface,
          actorBorder: brand,
          actorTextColor: fg,
          signalColor: v("--color-fg-2", "#a8b3ad"),
          signalTextColor: fg,
        },
      });

      let n = 0;
      for (const el of blocks) {
        const source = el.dataset.source ?? "";
        try {
          const { svg } = await mermaid.render(`kd-mermaid-${Date.now()}-${n++}`, source);
          if (cancelled) return;
          el.innerHTML = svg;
          el.dataset.rendered = "1";
        } catch {
          // Leave the plain-text source visible if a diagram has a syntax error.
          el.textContent = source;
          el.dataset.rendered = "error";
        }
      }
    };

    run();
    const observer = new MutationObserver(() => run());
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
    return () => {
      cancelled = true;
      observer.disconnect();
    };
  }, [pathname]);

  return null;
}
