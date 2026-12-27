"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ArrowRight, ChevronDown, Menu, X } from "lucide-react";
import { Logo } from "@/components/brand/Logo";
import { Icon } from "@/components/ui/Icon";
import { ACCENT, type Accent } from "@/components/services/accent";
import { cn } from "@/lib/utils";
import ThemeToggle from "@/components/theme/ThemeToggle";

export type NavLeaf = { label: string; href: string; icon: string; badge?: string };
export type NavChild = { label: string; href: string; description: string; icon: string; badge?: string; accent?: Accent; items?: NavLeaf[] };
export type NavItem = { label: string; href: string; children?: NavChild[]; footer?: { label: string; href: string }; highlight?: boolean };

export default function HeaderClient({ items, offset = 0 }: { items: NavItem[]; offset?: number }) {
  const headerRef = useRef<HTMLElement>(null);
  const pathname = usePathname();
  const [open, setOpen] = useState<string | null>(null);
  const [mobile, setMobile] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 12);
      // sit below the top strip, then slide up into its place as it scrolls away
      if (headerRef.current) {
        const top = `${Math.max(0, offset - window.scrollY)}px`;
        headerRef.current.style.top = top;
        headerRef.current.style.setProperty("--hdr-top", top);
      }
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [offset]);

  // close menus on navigation
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setOpen(null);
    setMobile(false);
  }, [pathname]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(null);
        setMobile(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobile ? "hidden" : "";
  }, [mobile]);

  const enter = (label: string) => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setOpen(label);
  };
  const leave = () => {
    closeTimer.current = setTimeout(() => setOpen(null), 120);
  };
  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <header ref={headerRef} className="fixed inset-x-0 top-0 z-50 px-3 pt-3 md:pt-4" style={{ top: offset }}>
      <div
        className={cn(
          "mx-auto flex h-14 max-w-[1200px] items-center justify-between gap-4 rounded-full border px-3 pl-5 transition-all duration-300",
          scrolled || mobile
            ? "border-line-2 bg-bg/75 shadow-[0_10px_40px_-20px_rgba(0,0,0,0.8)] light:shadow-[0_10px_40px_-24px_rgba(6,30,18,0.35)] backdrop-blur-xl"
            : "border-transparent bg-transparent light:border-line-2 light:bg-bg/80 light:backdrop-blur-xl",
        )}
      >
        <Logo />

        <nav aria-label="Main" className="hidden items-center gap-1 lg:flex">
          {items.map((item) =>
            item.children ? (
              <div key={item.label} className="relative" onMouseEnter={() => enter(item.label)} onMouseLeave={leave}>
                <button
                  type="button"
                  aria-expanded={open === item.label}
                  aria-haspopup="true"
                  onClick={() => setOpen(open === item.label ? null : item.label)}
                  className={cn(
                    "flex items-center gap-1 rounded-full px-3.5 py-2 text-sm transition-colors",
                    isActive(item.href) || open === item.label ? "text-fg" : "text-fg-2 hover:text-fg",
                  )}
                >
                  {item.label}
                  <ChevronDown className={cn("h-3.5 w-3.5 transition-transform", open === item.label && "rotate-180")} />
                </button>
                <div
                  className={cn(
                    // the panel is exactly as wide as its columns need, never wider
                    "kd-mega fixed left-1/2 w-max max-w-[calc(100vw-1.5rem)] -translate-x-1/2 pt-3 transition-[opacity,transform,visibility] duration-200 ease-out",
                    open === item.label ? "visible translate-y-0 opacity-100" : "pointer-events-none invisible -translate-y-2 opacity-0",
                  )}
                  style={{ top: "calc(var(--hdr-top, 0px) + 3.5rem)" }}
                >
                  <div className="overflow-hidden rounded-3xl border border-line-2 bg-bg-2/95 shadow-2xl backdrop-blur-xl">
                    <div className="flex gap-px bg-line">
                      {item.children.map((c) => {
                        const a = ACCENT[c.accent ?? "emerald"];
                        return (
                          <div key={c.href} className="flex min-w-0 flex-1 basis-[19rem] flex-col bg-bg-2 p-5">
                            <Link href={c.href} className="group/head block">
                              <span className="flex items-center gap-2.5">
                                <span className={cn("flex h-8 w-8 shrink-0 items-center justify-center rounded-lg", a.head)}>
                                  <Icon name={c.icon} className="h-4 w-4" />
                                </span>
                                <span className="text-sm font-semibold text-fg">{c.label}</span>
                                <ArrowRight className="h-3.5 w-3.5 shrink-0 text-fg-3 transition-transform group-hover/head:translate-x-0.5" />
                              </span>
                              <span className="mt-2 block text-caption leading-relaxed text-fg-3">{c.description}</span>
                            </Link>
                            <ul className="mt-4 space-y-0.5 border-t border-line pt-3">
                              {(c.items ?? []).map((leaf) => (
                                <li key={leaf.href}>
                                  <Link
                                    href={leaf.href}
                                    className="group/leaf flex items-center gap-2.5 rounded-lg px-2 py-1.5 transition-colors hover:bg-tint/[0.05]"
                                  >
                                    <Icon name={leaf.icon} className={cn("h-3.5 w-3.5 shrink-0 opacity-60 transition-opacity group-hover/leaf:opacity-100", a.text)} />
                                    <span className="text-caption leading-snug text-fg-2 transition-colors group-hover/leaf:text-fg">{leaf.label}</span>
                                    {leaf.badge && <span className="chip h-4 shrink-0 px-1.5 text-eyebrow">{leaf.badge}</span>}
                                  </Link>
                                </li>
                              ))}
                            </ul>
                          </div>
                        );
                      })}
                    </div>
                    <div className="flex flex-wrap items-center justify-between gap-3 border-t border-line bg-surface px-5 py-3.5">
                      <Link href={item.href} className="flex items-center gap-2 text-caption text-fg-2 transition-colors hover:text-fg">
                        <span className="h-1.5 w-1.5 rounded-full bg-brand" />
                        All services
                      </Link>
                      {item.footer && (
                        <Link href={item.footer.href} className="text-caption text-fg-3 transition-colors hover:text-fg">
                          {item.footer.label}
                        </Link>
                      )}
                      <Link href="/book" className="btn btn-primary btn-sm">
                        Book a scoping call <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <span key={item.label} className="relative">
                <Link
                  href={item.href}
                  aria-current={isActive(item.href) ? "page" : undefined}
                  className={cn(
                    "rounded-full px-3.5 py-2 text-sm transition-colors",
                    item.highlight ? "nav-glow" : isActive(item.href) ? "text-fg" : "text-fg-2 hover:text-fg",
                  )}
                >
                  {item.label}
                </Link>
              </span>
            ),
          )}
        </nav>

        <div className="flex items-center gap-2">
          <ThemeToggle className="hidden lg:inline-flex" />
          <Link href="/contact" className="hidden text-sm text-fg-2 transition-colors hover:text-fg sm:block sm:px-3">
            Contact
          </Link>
          <Link href="/book" className="btn btn-primary btn-sm">
            Book a call
          </Link>
          <button
            type="button"
            className="btn btn-icon lg:hidden"
            aria-label={mobile ? "Close menu" : "Open menu"}
            aria-expanded={mobile}
            onClick={() => setMobile(!mobile)}
          >
            {mobile ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile sheet */}
      <div
        className={cn(
          "fixed inset-x-3 bottom-3 top-[calc(4.75rem+var(--hdr-top,0px))] overflow-y-auto rounded-3xl border border-line-2 bg-bg-2/95 p-5 backdrop-blur-xl transition-all duration-300 lg:hidden",
          mobile ? "visible opacity-100" : "invisible pointer-events-none translate-y-2 opacity-0",
        )}
      >
        <nav aria-label="Mobile" className="space-y-6">
          {items.map((item) => (
            <div key={item.label}>
              <Link href={item.href} className="block text-lg font-medium text-fg">
                {item.label}
              </Link>
              {item.children && (
                <ul className="mt-3 space-y-4 border-l border-line pl-4">
                  {item.children.map((c) => {
                    const a = ACCENT[c.accent ?? "emerald"];
                    return (
                      <li key={c.href}>
                        <Link href={c.href} className="flex items-center gap-2 py-1 text-sm font-medium text-fg">
                          <Icon name={c.icon} className={cn("h-4 w-4", a.text)} />
                          {c.label}
                        </Link>
                        <ul className="mt-1 space-y-0.5">
                          {(c.items ?? []).map((leaf) => (
                            <li key={leaf.href}>
                              <Link href={leaf.href} className="block py-1 text-caption text-fg-3 hover:text-fg">
                                {leaf.label}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>
          ))}
          <div className="flex items-center justify-between">
            <span className="text-sm text-fg-2">Theme</span>
            <ThemeToggle labels />
          </div>
          <Link href="/contact" className="block text-lg font-medium text-fg">
            Contact
          </Link>
          <Link href="/book" className="btn btn-brand w-full">
            Book a call <ArrowRight className="h-4 w-4" />
          </Link>
        </nav>
      </div>
    </header>
  );
}
