import type { Metadata } from "next";
import { Check } from "lucide-react";
import { PageIntro } from "@/components/marketing/page-intro";
import { ButtonLink } from "@/components/ui/button";
import { cn } from "@/lib/cn";
import { MAX_PROJECTS } from "@/lib/mock-api";

export const metadata: Metadata = {
  title: "Pricing",
  description: "Avorun is free during the public beta. Paid plans will be announced at launch.",
};

const PLANS = [
  {
    name: "Beta",
    price: "Free",
    note: "during public beta",
    features: ["All 6 networks", "RPC, Archive & Trace, Data APIs", `Up to ${MAX_PROJECTS} projects`, "Usage analytics"],
    cta: { label: "Get Started", href: "/dashboard" },
    featured: true,
  },
  {
    name: "Growth",
    price: "At launch",
    note: "usage-based",
    features: ["Higher request limits", "Unlimited projects", "Team members", "Email support"],
    cta: { label: "Join the waitlist", href: "/contact" },
  },
  {
    name: "Enterprise",
    price: "Custom",
    note: "talk to us",
    features: ["Dedicated capacity", "Custom limits", "Priority support", "Onboarding help"],
    cta: { label: "Contact sales", href: "/contact" },
  },
];

export default function PricingPage() {
  return (
    <>
      <PageIntro eyebrow="Pricing" title="Free while we're in beta">
        Use every product at no cost during the public beta. Paid plans will be announced before launch.
      </PageIntro>
      <section className="mx-auto max-w-6xl px-5 py-16 sm:px-6">
        <ul className="grid gap-5 md:grid-cols-3">
          {PLANS.map((p) => (
            <li
              key={p.name}
              className={cn(
                "flex flex-col rounded-2xl border bg-white p-7",
                p.featured ? "border-brand-500 shadow-[var(--shadow-pop)]" : "border-line",
              )}
            >
              <h2 className="text-sm font-semibold text-ink">{p.name}</h2>
              <p className="mt-4 text-3xl font-semibold tracking-tight">{p.price}</p>
              <p className="text-sm text-subtle">{p.note}</p>
              <ul className="mt-6 flex-1 space-y-3">
                {p.features.map((f) => (
                  <li key={f} className="flex items-start gap-2 text-sm text-ink-soft">
                    <Check className="mt-0.5 size-4 shrink-0 text-brand-500" aria-hidden /> {f}
                  </li>
                ))}
              </ul>
              <ButtonLink href={p.cta.href} variant={p.featured ? "primary" : "secondary"} className="mt-8">
                {p.cta.label}
              </ButtonLink>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
