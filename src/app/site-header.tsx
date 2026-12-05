import Link from "next/link";
import { Brand } from "./ui";

export const sections = [
  { href: "/dashboard", title: "Dashboard", icon: "passport", summary: "Create, publish and manage your product passports." },
  { href: "/why-dpp", title: "Why you need a DPP", icon: "help", summary: "Understand who uses passports and when they may be required." },
  { href: "/guide", title: "The DPP process", icon: "layers", summary: "Follow the steps from collecting product data to sharing a QR label." },
] as const;

export function SiteHeader({ current }: { current: "/" | (typeof sections)[number]["href"] }) {
  return (
    <header className="site-header">
      <Link href="/" aria-label="DPP App home"><Brand /></Link>
      <nav aria-label="Main navigation">
        {sections.map(({ href, title }) => (
          <Link key={href} href={href} aria-current={current === href ? "page" : undefined}>{title}</Link>
        ))}
      </nav>
    </header>
  );
}
