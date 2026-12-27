import { TOP_BAR_HEIGHT } from "./TopBar";
import HeaderClient, { type NavItem } from "./HeaderClient";
import { getServices, getSite, getSolutions } from "@/lib/content/loaders";

/** Builds the nav from content/site.yml, filling the Services and Academy menus from their content folders. */
export default function Header() {
  const site = getSite();
  const services = getServices();
  const solutions = getSolutions();

  const items: NavItem[] = site.nav.map((n) => {
    if (n.children === "services") {
      return {
        label: n.label,
        href: n.href,
        children: services.map((s) => ({
          label: s.title,
          href: `/services/${s.slug}`,
          description: s.tagline,
          icon: s.icon,
          accent: s.accent,
          items: s.subservices.map((sub) => ({ label: sub.title, href: `/services/${s.slug}/${sub.slug}`, icon: sub.icon, badge: sub.badge })),
        })),
        footer: { label: "See pricing and engagement models", href: "/pricing" },
      };
    }
    if (n.children === "solutions") {
      const group = (kind: "industry" | "situation", label: string, description: string, icon: string, accent: "sky" | "amber") => ({
        label,
        href: `/solutions#${kind === "industry" ? "industries" : "situations"}`,
        description,
        icon,
        accent,
        items: solutions
          .filter((x) => x.kind === kind)
          .map((x) => ({ label: x.title, href: `/solutions/${x.slug}`, icon: x.icon })),
      });
      return {
        label: n.label,
        href: n.href,
        children: [
          group("industry", "By industry", "What your sector actually gets attacked for.", "Building2", "sky"),
          group("situation", "By situation", "A launch, an audit, a questionnaire or an incident.", "Compass", "amber"),
        ],
        footer: { label: "See pricing and engagement models", href: "/pricing" },
      };
    }
    // The Academy is a plain, highlighted link (no dropdown), so visitors spot it straight away.
    if (n.children === "academy") return { label: n.label, href: n.href, highlight: true };
    return { label: n.label, href: n.href };
  });

  return <HeaderClient items={items} offset={site.topBar?.text ? TOP_BAR_HEIGHT : 0} />;
}
