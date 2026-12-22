import { APP_MODULE_STATUS, APP_NAV_ACCOUNT, APP_NAV_SPACE, APP_NAV_TOP_LINKS } from "@/config/navigation";

/** These pages write their own main heading. */
const OWN_HEADING = ["/app", "/app/astro-ai", "/app/family"];
const NAV_ITEMS = [...APP_NAV_SPACE, ...APP_NAV_ACCOUNT, ...APP_NAV_TOP_LINKS];

/** The main heading for a page, or null when the page writes its own. */
export function getPageTitle(pathname: string): string | null {
  if (OWN_HEADING.includes(pathname)) return null;
  return NAV_ITEMS.find((item) => item.href === pathname)?.label ?? null;
}

/** The trail in the top bar. A page inside a section links back to that section. */
export function getTrail(pathname: string): { label: string; href?: string }[] {
  const home = { label: "Your space", href: "/app" };
  if (pathname === "/app") return [{ label: "Your space" }];
  const exact = NAV_ITEMS.find((item) => item.href === pathname);
  if (exact) return [home, { label: exact.label }];
  const section = NAV_ITEMS.find((item) => item.href !== "/app" && pathname.startsWith(`${item.href}/`));
  if (section) return [home, { label: section.label, href: section.href }];
  const status = APP_MODULE_STATUS[pathname];
  return status ? [home, { label: status.title }] : [home];
}
