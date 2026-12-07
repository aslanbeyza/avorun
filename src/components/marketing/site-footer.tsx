import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Logo } from "@/components/brand/logo";
import { ButtonLink } from "@/components/ui/button";

const COLUMNS = [
  {
    title: "Products",
    links: [
      { label: "RPC Nodes", href: "/#rpc-nodes" },
      { label: "Archive & Trace", href: "/#archive-trace" },
      { label: "Web3 Data APIs", href: "/#web3-data-apis" },
      { label: "Supported Networks", href: "/#networks" },
    ],
  },
  {
    title: "Developers",
    links: [
      { label: "Documentation", href: "/docs" },
      { label: "Dashboard", href: "/dashboard" },
      { label: "Pricing", href: "/pricing" },
      { label: "Status", href: "/status" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About", href: "/about" },
      { label: "Careers", href: "/careers" },
      { label: "Contact", href: "/contact" },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Privacy", href: "/privacy" },
      { label: "Terms", href: "/terms" },
    ],
  },
] as const;

export function SiteFooter() {
  return (
    <footer className="border-t border-line bg-white">
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        <div className="my-14 rounded-2xl bg-brand-500 px-6 py-8 text-white shadow-[var(--shadow-pop)] sm:px-10 md:flex md:items-center md:justify-between">
          <div>
            <p className="text-xl font-semibold tracking-tight sm:text-2xl">Get your first endpoint in a minute.</p>
            <p className="mt-1 text-brand-100">Create a project, pick a network, copy your key.</p>
          </div>
          <ButtonLink href="/dashboard" variant="secondary" size="lg" className="mt-5 border-white md:mt-0">
            Get Started <ArrowRight className="size-4" aria-hidden />
          </ButtonLink>
        </div>

        <div className="grid grid-cols-2 gap-10 pb-12 md:grid-cols-[1.4fr_repeat(4,1fr)]">
          <div className="col-span-2 md:col-span-1">
            <Logo />
            <p className="mt-4 max-w-xs text-sm text-muted">
              Blockchain infrastructure and data services for developers and Web3 teams.
            </p>
          </div>
          {COLUMNS.map((col) => (
            <nav key={col.title} aria-label={col.title}>
              <h2 className="text-sm font-semibold text-ink">{col.title}</h2>
              <ul className="mt-4 space-y-2.5">
                {col.links.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className="text-sm text-muted transition-colors hover:text-brand-500">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        <div className="flex flex-col gap-2 border-t border-line py-6 text-sm text-subtle sm:flex-row sm:justify-between">
          <p>© {new Date().getFullYear()} CLP Network Bilişim &amp; Yazılım. All rights reserved.</p>
          <p>Avorun is in beta. Features and pricing may change before launch.</p>
        </div>
      </div>
    </footer>
  );
}
